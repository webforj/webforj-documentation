---
sidebar_position: 3
title: Deploying to Azure
description: Deploy a webforJ app to Azure App Service with the Azure Web App Maven plugin, or to Azure Container Apps, with session affinity and an always-on instance.
---

Azure offers two services that run a webforJ app:

| Service | Use it for |
|---|---|
| [App Service](#app-service) | A JAR or WAR, deployed with the Azure Web App Maven plugin |
| [Azure Container Apps](#azure-container-apps) | A container image |

## App Service {#app-service}

Azure App Service runs Java apps on managed Linux or Windows instances. The Java SE stack runs the Spring Boot JAR, the Tomcat stack runs a WAR. The Azure Web App Maven plugin creates the app and deploys it from the project.

### Prerequisites {#prerequisites}

- An Azure subscription
- The [Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli)
- A Spring Boot app built with `mvn package`, see [Preparing for Production](../preparing-for-production)

Sign in once:

```bash
az login
```

### Add the Maven plugin {#add-the-maven-plugin}

Run the configuration goal from the project root. It asks for the subscription, the operating system, the Java version, and the stack, then writes the plugin into `pom.xml`:

```bash
mvn com.microsoft.azure:azure-webapp-maven-plugin:2.14.1:config
```

Choose **Linux**, **Java 21**, and **Java SE** for the JAR. The goal doesn't offer Java 25, although App Service supports it. For a project that compiles for Java 25, change `javaVersion` to `Java 25` in `pom.xml` afterwards.

Add the `appSettings`, which the goal doesn't write, and check the values of `region` and `pricingTier`. The goal doesn't ask for a region, and the values it writes can be unavailable to your subscription. The result looks like this:

```xml title="pom.xml"
<plugin>
  <groupId>com.microsoft.azure</groupId>
  <artifactId>azure-webapp-maven-plugin</artifactId>
  <version>2.14.1</version>
  <configuration>
    <schemaVersion>v2</schemaVersion>
    <resourceGroup>my-app-rg</resourceGroup>
    <appName>my-app</appName>
    <region>swedencentral</region>
    <pricingTier>B1</pricingTier>
    <runtime>
      <os>Linux</os>
      <javaVersion>Java 21</javaVersion>
      <webContainer>Java SE</webContainer>
    </runtime>
    <appSettings>
      <property>
        <name>SPRING_PROFILES_ACTIVE</name>
        <value>prod</value>
      </property>
      <property>
        <name>WEBFORJ_RELOADONSERVERERROR</name>
        <value>true</value>
      </property>
    </appSettings>
    <deployment>
      <resources>
        <resource>
          <directory>${project.basedir}/target</directory>
          <includes>
            <include>*.jar</include>
          </includes>
        </resource>
      </resources>
    </deployment>
  </configuration>
</plugin>
```

App Service sets the `SERVER_PORT` environment variable for Java apps, and Spring Boot listens on it without further configuration. `WEBFORJ_RELOADONSERVERERROR` lets open pages reload by themselves after the app restarts, see [restarts and scaling](../preparing-for-production#restarts-and-scaling).

### Deploy {#deploy}

```bash
mvn package azure-webapp:deploy
```

The first run creates the resource group, the App Service plan, and the app. Later runs deploy the new JAR. The plugin prints the address of the app when it finishes.

The plugin waits 60 seconds for the upload to be confirmed. If the log repeats `Channel response timed out after 60000 milliseconds`, the plugin keeps uploading the JAR, and every upload restarts the app. Stop the command then; App Service finishes the last upload on its own.

### Choose a region {#choose-a-region}

This command lists the regions that offer the `B1` tier on Linux:

```bash
az appservice list-locations --sku B1 --linux-workers-enabled -o table
```

The list doesn't show whether a region accepts your subscription. The deployment can still fail:

| Error | What to do |
|---|---|
| `The selected region is currently not accepting new customers` | Set another `region` |
| `Operation cannot be completed without additional quota` | Set a smaller `pricingTier` such as `B1`, another `region`, or request the quota in the Azure portal |
| `App Service Plan Create operation is throttled` | Azure blocks new plans for the whole subscription after several failed attempts. Stop retrying and try again later. Another region doesn't help |

Check both values before the first deployment, since every failed attempt counts toward the block.

### Configure the app {#configure-the-app}

A webforJ app depends on two settings. App Service often turns them on when it creates the app; set them to be sure:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    az webapp config set --resource-group my-app-rg --name my-app --always-on true
    az webapp update --resource-group my-app-rg --name my-app \
      --client-affinity-enabled true
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    az webapp config set --resource-group my-app-rg --name my-app --always-on true
    az webapp update --resource-group my-app-rg --name my-app `
      --client-affinity-enabled true
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

| Setting | Why |
|---|---|
| Always On | Without it, App Service unloads the app after 20 minutes without requests, which ends all sessions |
| Session affinity | Keeps every user on one instance when the plan runs more than one, see [sticky sessions](../preparing-for-production#sticky-sessions) |

App Service ends requests after about 230 seconds, much longer than the 50-second heartbeat, so the default `webforj.clientHeartbeatRate` works. Changing app settings restarts the app, which ends the sessions on it.

### Deploy a WAR {#deploy-a-war}

For a WAR built from the `webforj` flavor of the archetype, choose the Tomcat stack in the configuration goal. The goal doesn't offer Tomcat 11, so set `webContainer` to `Tomcat 11.0` in `pom.xml` afterwards. Leave out the `appSettings`, since a WAR reads `webforj.conf` and reloads open pages by default:

```xml title="pom.xml"
<runtime>
  <os>Linux</os>
  <javaVersion>Java 21</javaVersion>
  <webContainer>Tomcat 11.0</webContainer>
</runtime>
```

Change the `include` pattern of the deployment resource to `*.war`. App Service deploys the WAR as `app.war` and serves it at `/`.

Then build and deploy the WAR:

```bash
mvn package -Pprod azure-webapp:deploy
```

:::info Use Tomcat 11
App Service offers Tomcat 11 and Tomcat 10.1 with Java 21 and 25. Use Tomcat 11: on Tomcat 10.1, [`SessionObjectTable`](/docs/advanced/object-string-tables#sessionobjecttable) isn't available because it needs Servlet 6.1, and a [Spring Boot app packaged as a WAR](../traditional-servers#spring-boot-apps) doesn't run.
:::

### Scaling {#scaling}

- Scale out the App Service plan to run more instances. Session affinity keeps users on their instance.
- The app needs outbound access to TCP port `27000` for the license server, which App Service allows by default.

### Remove the app {#remove-the-app}

To stop the costs after a test, delete the resource group with everything in it:

```bash
az group delete --name my-app-rg
```

## Azure Container Apps {#azure-container-apps}

Azure Container Apps runs the container image from [Containerization](../containerization) and offers sticky sessions. Create a resource group and an environment once:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    az group create --name my-app-rg --location swedencentral
    az containerapp env create --name my-env --resource-group my-app-rg \
      --location swedencentral
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    az group create --name my-app-rg --location swedencentral
    az containerapp env create --name my-env --resource-group my-app-rg `
      --location swedencentral
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

### Push the image {#push-the-image}

Container Apps pulls the image from a registry. Create an Azure Container Registry once, sign Docker in, then build and push the image from the project root. The registry name must be unique across Azure, with 5 to 50 lowercase letters and digits:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    az acr create --name <registry-name> --resource-group my-app-rg \
      --sku Basic
    az acr login --name <registry-name>
    docker build --platform linux/amd64 \
      -t <registry-name>.azurecr.io/my-app:1 .
    docker push <registry-name>.azurecr.io/my-app:1
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    az acr create --name <registry-name> --resource-group my-app-rg `
      --sku Basic
    az acr login --name <registry-name>
    docker build --platform linux/amd64 `
      -t <registry-name>.azurecr.io/my-app:1 .
    docker push <registry-name>.azurecr.io/my-app:1
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

The `docker build` command needs the `Dockerfile` from [Containerization](../containerization) in the project root. If you build with the Spring Boot Maven plugin instead, replace the command as described in [Build an image without a Dockerfile](../containerization#build-an-image-without-a-dockerfile).

Container Apps runs only `linux/amd64` images. The `--platform` option matters when you build on a machine with an Arm processor, such as a Mac with Apple silicon.

### Create the app {#create-the-app}

Create the app and turn on sticky sessions:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    az containerapp create --name my-app --resource-group my-app-rg \
      --environment my-env \
      --image <registry-name>.azurecr.io/my-app:1 \
      --registry-server <registry-name>.azurecr.io \
      --registry-identity system \
      --ingress external --target-port 8080 \
      --min-replicas 1 --max-replicas 3 \
      --scale-rule-name http --scale-rule-type http \
      --scale-rule-http-concurrency 200 \
      --env-vars SPRING_PROFILES_ACTIVE=prod
    az containerapp ingress sticky-sessions set \
      --name my-app --resource-group my-app-rg --affinity sticky
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    az containerapp create --name my-app --resource-group my-app-rg `
      --environment my-env `
      --image <registry-name>.azurecr.io/my-app:1 `
      --registry-server <registry-name>.azurecr.io `
      --registry-identity system `
      --ingress external --target-port 8080 `
      --min-replicas 1 --max-replicas 3 `
      --scale-rule-name http --scale-rule-type http `
      --scale-rule-http-concurrency 200 `
      --env-vars SPRING_PROFILES_ACTIVE=prod
    az containerapp ingress sticky-sessions set `
      --name my-app --resource-group my-app-rg --affinity sticky
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

- `--registry-identity system` gives the app an identity of its own with permission to pull from the registry. Your Azure account needs the right to assign roles for this, for example as **Owner** of the subscription. For an image in a public registry, leave out both `--registry` options.
- For a new release, push the image with a new tag, then run `az containerapp update --name my-app --resource-group my-app-rg --image <registry-name>.azurecr.io/my-app:2`.
- Sticky sessions work in single revision mode.
- The HTTP scale rule reacts to activity, not to the number of open tabs. Azure divides the requests of the last 15 seconds by 15, and an idle tab sends one request every 50 seconds. Set `--min-replicas`, `--cpu`, and `--memory` for the tabs you expect.
- Ingress ends requests after 240 seconds, longer than the 50-second heartbeat.

To remove the app, the environment, and the registry after a test, run `az group delete --name my-app-rg`. If you deployed to App Service with the same resource group, this deletes that app too.
