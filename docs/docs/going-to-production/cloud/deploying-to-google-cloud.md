---
sidebar_position: 4
title: Deploying to Google Cloud
description: Deploy a webforJ app to Google Cloud Run or App Engine flexible, with session affinity and an always-on instance.
---

Google Cloud offers two services that run a webforJ app:

| Service | Use it for |
|---|---|
| [Cloud Run](#deploy-to-cloud-run) | A container image with session affinity, the first choice on Google Cloud |
| [App Engine flexible](#app-engine-flexible) | An alternative on managed VMs with session affinity |

App Engine standard doesn't suit a webforJ app, because it offers no session affinity and starts new instances for every few concurrent requests.

## Prerequisites {#prerequisites}

- A Google Cloud project with billing turned on
- The [Google Cloud CLI](https://cloud.google.com/sdk/docs/install)
- For a WAR, the Jetty `Dockerfile` from [Containerization](../containerization) in the project root, with both `FROM` lines on the Java version the project compiles for. A Spring Boot app doesn't need a `Dockerfile`

Sign in, select the project, and turn on the services Cloud Run uses:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    gcloud auth login
    gcloud config set project my-project-id
    gcloud services enable run.googleapis.com cloudbuild.googleapis.com \
      artifactregistry.googleapis.com
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    gcloud auth login
    gcloud config set project my-project-id
    gcloud services enable run.googleapis.com cloudbuild.googleapis.com `
      artifactregistry.googleapis.com
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

In a new project, a deploy right after turning on the services can fail with `PERMISSION_DENIED` for the default service account while the services finish starting. Wait a few minutes and run the deploy again.

## Deploy to Cloud Run {#deploy-to-cloud-run}

From the project root, deploy the source. Cloud Build builds the image and Cloud Run starts it:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    gcloud run deploy my-app \
      --source . \
      --region europe-west1 \
      --allow-unauthenticated \
      --port 8080 \
      --min-instances 1 \
      --max-instances 1 \
      --memory 1Gi \
      --session-affinity \
      --no-cpu-throttling \
      --concurrency 500 \
      --timeout 3600 \
      --set-env-vars "SPRING_PROFILES_ACTIVE=prod,WEBFORJ_RELOADONSERVERERROR=true"
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    gcloud run deploy my-app `
      --source . `
      --region europe-west1 `
      --allow-unauthenticated `
      --port 8080 `
      --min-instances 1 `
      --max-instances 1 `
      --memory 1Gi `
      --session-affinity `
      --no-cpu-throttling `
      --concurrency 500 `
      --timeout 3600 `
      --set-env-vars "SPRING_PROFILES_ACTIVE=prod,WEBFORJ_RELOADONSERVERERROR=true"
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

The command prints the address of the service. Run it again to deploy a new release. `WEBFORJ_RELOADONSERVERERROR=true` lets open pages of a Spring Boot app reload by themselves when Cloud Run replaces an instance.

When the project contains a `Dockerfile`, Cloud Build uses it. Without one, Google's buildpacks build the Spring Boot app and choose the Java version, which can be newer than the one the project compiles for. To set the version yourself, add `--set-build-env-vars GOOGLE_RUNTIME_VERSION=21`.

| Flag | Why |
|---|---|
| `--min-instances 1` | Cloud Run scales to zero by default, which ends all sessions. One instance keeps running |
| `--max-instances 1` | Keeps every user on the one instance, see [Run one instance](#run-one-instance) |
| `--memory 1Gi` | The default of 512 MiB is too small: Cloud Run stops an instance that exceeds its limit, which ends the sessions on it |
| `--session-affinity` | Sends the requests of a user to the same instance when more than one runs, including during a deploy, see [sticky sessions](../preparing-for-production#sticky-sessions) |
| `--no-cpu-throttling` | Keeps CPU available between requests, so timers, background work, and the license connection keep running |
| `--concurrency 500` | Each open tab holds one request. The default of 80 would start a new instance after 80 tabs |
| `--timeout 3600` | Allows requests up to one hour, much longer than the 50-second heartbeat |

### Run one instance {#run-one-instance}

Session affinity on Cloud Run holds only while an instance has capacity. When an instance reaches its concurrency limit or its CPU limit, the next request goes to another instance and the user reloads into a fresh session. A few tabs loading at the same time can be enough to reach the CPU limit of one vCPU.

Run one instance and size it for the tabs you expect with `--cpu` and `--memory`. Raise `--max-instances` only if occasional reloads are acceptable, and then leave headroom on every instance.

Cloud Run allows outbound connections, including TCP port `27000` for the license server.

### Remove the service {#remove-the-service}

Cloud Run has no command to stop a service, and `--min-instances 1` keeps one instance running and billed. To stop the costs after a test, delete the service. The second command deletes the images it was built from:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    gcloud run services delete my-app --region europe-west1
    gcloud artifacts repositories delete cloud-run-source-deploy \
      --location europe-west1
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    gcloud run services delete my-app --region europe-west1
    gcloud artifacts repositories delete cloud-run-source-deploy `
      --location europe-west1
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

## App Engine flexible {#app-engine-flexible}

App Engine flexible runs the app on managed VMs and supports session affinity. Its Java runtime runs an executable JAR, so it suits the Spring Boot JAR; for a WAR, see [Deploy a WAR](#deploy-a-war-to-app-engine). Create the App Engine app in the project once and enable the API of the flexible environment:

```bash
gcloud app create --region=europe-west3
gcloud services enable appengineflex.googleapis.com
```

If `gcloud app create` reports that the project already contains an App Engine app, skip it. A project has only one such app, and its region can't change. The message doesn't mean that a version is running.

Configure the app in `app.yaml`, with `runtime_version` set to the Java version the project compiles for, and deploy with `gcloud app deploy`. Each Java version runs on one operating system: Java 25 on `ubuntu24`, Java 21 on `ubuntu22`.

```yaml title="app.yaml"
runtime: java
env: flex
runtime_config:
  operating_system: "ubuntu24"
  runtime_version: "25"
network:
  session_affinity: true
automatic_scaling:
  min_num_instances: 1
  max_num_instances: 1
resources:
  cpu: 1
  memory_gb: 2
env_variables:
  SPRING_PROFILES_ACTIVE: "prod"
  WEBFORJ_RELOADONSERVERERROR: "true"
```

The default VM has 0.6 GB of memory, which leaves the app too little heap: page loads and clicks take many seconds. `memory_gb: 2` gives it enough room.

A deploy takes 10 to 15 minutes, because App Engine creates new VMs for every version. If it fails with an internal error after the app has started, run `gcloud app deploy` again. Once the new version serves all traffic, App Engine stops the VMs of the previous version.

`max_num_instances: 1` keeps every user on one VM. Session affinity isn't guaranteed: when an instance is busy, App Engine can send a request to another instance even while both run, and the user reloads into a fresh session. Raise `max_num_instances` only if occasional reloads are acceptable, and give the one VM more CPU and memory with the `resources` setting instead. Google can also restart flexible VMs every week to install updates, which ends the sessions on them.

### Stop the app {#stop-the-app}

A version runs and costs money until you stop it. Find the version that's serving, then stop it:

```bash
gcloud app versions list
gcloud app versions stop <version>
```

`gcloud app versions start <version>` starts it again. App Engine doesn't delete the version that receives the traffic. Delete the project to remove everything.

### Deploy a WAR {#deploy-a-war-to-app-engine}

For a WAR built from the `webforj` flavor of the archetype, use a custom runtime instead of the Java runtime. App Engine then builds the image from the Jetty `Dockerfile` in [Containerization](../containerization), placed in the project root with both `FROM` lines on the Java version the project compiles for:

```yaml title="app.yaml"
runtime: custom
env: flex
network:
  session_affinity: true
automatic_scaling:
  min_num_instances: 1
  max_num_instances: 1
resources:
  cpu: 1
  memory_gb: 2
```

Keep `memory_gb: 2`, as for the JAR. The WAR reloads open pages by default after a restart, so it needs no environment variables. Deploy with `gcloud app deploy` as for the JAR.
