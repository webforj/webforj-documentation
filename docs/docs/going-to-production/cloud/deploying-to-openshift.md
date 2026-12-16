---
sidebar_position: 6
title: Deploying to OpenShift
description: Deploy a webforJ app to Red Hat OpenShift from its Dockerfile, with a longer route timeout, a readiness probe, and the permissions the Jetty image needs.
---

Red Hat OpenShift builds the image from the Dockerfile in [Containerization](../containerization) and runs it as a deployment behind its router. The router keeps every user on one pod by default. Its timeout of 30 seconds is shorter than the heartbeat, so the route needs a longer one.

## Prerequisites {#prerequisites}

- Access to an OpenShift cluster, for example the free [Developer Sandbox](https://developers.redhat.com/developer-sandbox)
- The [`oc` CLI](https://docs.okd.io/latest/cli_reference/openshift_cli/getting-started-cli.html)
- A project with the Dockerfile from [Containerization](../containerization), with both `FROM` lines on the Java version the project compiles for

Sign in with the command that the web console shows under **Copy login command** in the user menu:

```bash
oc login --token=<token> --server=<server>
```

## Prepare the Jetty image {#prepare-the-jetty-image}

OpenShift runs containers with a random user ID in the root group. The Spring Boot image works without changes. The Jetty image writes to its base folder at startup and fails with `Permission denied`. For a WAR, replace the `COPY --from=build` line in the Jetty Dockerfile with these lines, which give the root group write access:

```dockerfile title="Dockerfile"
COPY --from=build --chown=jetty:root /src/target/*.war \
  /var/lib/jetty/webapps/ROOT.war
USER root
RUN mkdir -p /tmp/jetty \
 && chgrp -R 0 /var/lib/jetty /tmp/jetty \
 && chmod -R g=u /var/lib/jetty /tmp/jetty
USER jetty
```

## Deploy {#deploy}

From the project root, upload the project folder, build the image in the cluster, and start the app:

```bash
oc new-build --binary --strategy=docker --name my-app
oc start-build my-app --from-dir=. --wait
oc new-app --name my-app --image-stream=my-app:latest
oc set probe deployment/my-app --readiness --get-url=http://:8080/
oc expose service my-app
oc annotate route my-app haproxy.router.openshift.io/timeout=120s
```

`oc get route my-app` shows the address of the app. For each new release, run `oc start-build` again. OpenShift then rolls out the new image, and open pages reload into it.

| Command | Why |
|---|---|
| `oc set probe` | Keeps a new pod out of the router until the app answers, so open pages don't wait for a pod that's still starting |
| `oc annotate route` | Gives the route a longer timeout than the 50-second heartbeat. Without it, the router ends the open request after 30 seconds with a `504` error, see [requests that stay open](../preparing-for-production#requests-that-stay-open) |

To deploy an image from a registry instead, skip the two build commands and use `oc new-app --name my-app --image <registry>/my-app:1`.

`oc expose` creates an HTTP route. For HTTPS with the certificate of the cluster, create the route with `oc create route edge my-app --service=my-app` instead, then set the same timeout on it.

## Scaling {#scaling}

The router sets a cookie that keeps every user on one pod, see [sticky sessions](../preparing-for-production#sticky-sessions). It needs no configuration, so add pods with one command:

```bash
oc scale deployment/my-app --replicas=2
```

- Don't set the route annotation `haproxy.router.openshift.io/disable_cookies`. It turns off the cookie, and the app breaks with more than one pod.
- Set a memory limit, so the heap follows it: `oc set resources deployment/my-app --limits=memory=1Gi`.
- The app needs outbound access to TCP port `27000` for the license server. Check that network policies allow it.
