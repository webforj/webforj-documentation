---
sidebar_position: 2
title: Deploying to AWS
description: Deploy a webforJ app to AWS with Elastic Beanstalk, Amazon ECS on Fargate, or Amazon Lightsail containers, with sticky sessions and load balancer timeouts.
---

AWS offers three services that run a webforJ app:

| Service | Use it for |
|---|---|
| [Elastic Beanstalk](#elastic-beanstalk) | A JAR or WAR on instances behind an Application Load Balancer with sticky sessions |
| [Amazon ECS on Fargate](#amazon-ecs-on-fargate) | A container image behind an Application Load Balancer with sticky sessions |
| [Amazon Lightsail containers](#amazon-lightsail-containers) | A simple setup with a single instance |

## Elastic Beanstalk {#elastic-beanstalk}

AWS Elastic Beanstalk runs the app on EC2 instances behind an Application Load Balancer and handles provisioning, scaling, and deployments. The Java SE platform runs the Spring Boot JAR, the Tomcat platform runs a WAR.

### Prerequisites {#prerequisites}

- An AWS account with permissions for Elastic Beanstalk, EC2, and Elastic Load Balancing
- The [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) and the [EB CLI](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/eb-cli3.html)
- A Spring Boot app built with `mvn package`, see [Preparing for Production](../preparing-for-production)

### Set up the CLI {#set-up-the-cli}

Store your credentials, then initialize the project from its root folder:

```bash
aws configure
eb init my-app --platform corretto-21 --region <region>
```

Choose the platform for your packaging and the Java version the project compiles for:

| Packaging | Java 21 | Java 25 |
|---|---|---|
| Spring Boot JAR | `corretto-21` | `corretto-25` |
| WAR | `tomcat-11-corretto-21` | `tomcat-11-corretto-25` |

Pass the platform in the command, as shown. Without `--platform`, `eb init` doesn't always offer the full list: it suggests Docker when the project contains a `Dockerfile`, and it reuses the platform of an existing app or an earlier `eb init` without asking. Pass `--region` as well, because `eb init` doesn't ask for the region when you set the platform.

### Configure the environment {#configure-the-environment}

Elastic Beanstalk reads environment settings from `.ebextensions` folders inside the deployed bundle. Create `.ebextensions/webforj.config` in the project root:

```yaml title=".ebextensions/webforj.config"
option_settings:
  aws:elasticbeanstalk:application:environment:
    SERVER_PORT: 5000
    SPRING_PROFILES_ACTIVE: prod
    WEBFORJ_RELOADONSERVERERROR: "true"
  aws:elasticbeanstalk:environment:process:default:
    StickinessEnabled: true
    StickinessType: lb_cookie
    DeregistrationDelay: 60
  aws:elbv2:loadbalancer:
    IdleTimeout: 120
```

| Setting | Why |
|---|---|
| `SERVER_PORT: 5000` | On the Java SE platform, nginx forwards requests to port 5000 |
| `WEBFORJ_RELOADONSERVERERROR: "true"` | Lets open pages reload by themselves after an instance is replaced, see [restarts and scaling](../preparing-for-production#restarts-and-scaling) |
| `StickinessEnabled`, `StickinessType` | Keeps every user on one instance, see [sticky sessions](../preparing-for-production#sticky-sessions) |
| `DeregistrationDelay` | Lets open requests finish before an instance leaves the load balancer |
| `IdleTimeout: 120` | Keeps the open request of the browser alive longer than the 50-second heartbeat |

The nginx proxy on each instance waits 60 seconds for a response by default. That's enough for the default heartbeat of 50 seconds. If you set `webforj.clientHeartbeatRate` to more than 55 seconds, raise the nginx `proxy_read_timeout` as described in [Reverse proxy configuration](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-linux-extend.proxy.html).

### Build the deployment bundle {#build-the-deployment-bundle}

A bundle for the Java SE platform is a ZIP file with the JAR, a `Procfile` that starts it, and the `.ebextensions` folder. Run these commands in the project root to build it. The `echo` line writes the `Procfile`:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    mvn package
    rm -rf target/eb && mkdir -p target/eb
    cp target/my-app-1.0-SNAPSHOT.jar target/eb/app.jar
    cp -r .ebextensions target/eb/
    echo "web: java -XX:MaxRAMPercentage=75 -jar app.jar" > target/eb/Procfile
    (cd target/eb && zip -r ../my-app-eb.zip .)
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    mvn package
    Remove-Item -Recurse -Force target/eb -ErrorAction Ignore
    New-Item -ItemType Directory -Force target/eb | Out-Null
    Copy-Item target/my-app-1.0-SNAPSHOT.jar target/eb/app.jar
    Copy-Item -Recurse .ebextensions target/eb/
    $procfile = "web: java -XX:MaxRAMPercentage=75 -jar app.jar`n"
    Set-Content -NoNewline -Encoding ascii target/eb/Procfile $procfile
    jar --create --no-manifest --file target/my-app-eb.zip -C target/eb .
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

Tell the EB CLI to upload the bundle instead of the project folder. Add these lines to the `.elasticbeanstalk/config.yml` file that `eb init` created:

```yaml title=".elasticbeanstalk/config.yml"
deploy:
  artifact: target/my-app-eb.zip
```

### Deploy {#deploy}

Create an environment with an Application Load Balancer, which stickiness requires:

```bash
eb create my-app-prod --elb-type application
```

Wait until `eb create` reports a successful launch before you open the app. Until then, the address doesn't exist, the browser reports that it can't find the server, and your network can keep that answer for up to 15 minutes.

For later releases, build the bundle again and deploy it:

```bash
eb deploy
```

`eb open` opens the app in the browser, and `eb logs` fetches the logs of the instances.

### Deploy a WAR {#deploy-a-war}

A WAR built from the `webforj` flavor of the archetype runs on the Tomcat platform. The steps differ from the JAR in the platform, the configuration file, and the bundle:

1. Initialize the project with a Tomcat 11 platform:

   ```bash
   eb init my-app --platform tomcat-11-corretto-21 --region <region>
   ```

2. Create `.ebextensions/webforj.config` as described in [Configure the environment](#configure-the-environment), but leave out the `aws:elasticbeanstalk:application:environment` block. A WAR reads `webforj.conf` and reloads open pages by default.

3. Build the WAR and bundle it as `ROOT.war`, which Elastic Beanstalk serves at `/`. The bundle needs no `Procfile`:

   <!-- vale off -->
   <Tabs groupId="shell">
     <TabItem value="bash" label="macOS and Linux" default>
       ```bash
       mvn package -Pprod
       rm -rf target/eb && mkdir -p target/eb
       cp target/my-app-1.0-SNAPSHOT.war target/eb/ROOT.war
       cp -r .ebextensions target/eb/
       (cd target/eb && zip -r ../my-app-eb.zip .)
       ```
     </TabItem>
     <TabItem value="powershell" label="Windows (PowerShell)">
       ```powershell
       mvn package -Pprod
       Remove-Item -Recurse -Force target/eb -ErrorAction Ignore
       New-Item -ItemType Directory -Force target/eb | Out-Null
       Copy-Item target/my-app-1.0-SNAPSHOT.war target/eb/ROOT.war
       Copy-Item -Recurse .ebextensions target/eb/
       jar --create --no-manifest --file target/my-app-eb.zip -C target/eb .
       ```
     </TabItem>
   </Tabs>
   <!-- vale on -->

4. Add the `deploy` lines from [Build the deployment bundle](#build-the-deployment-bundle) to `.elasticbeanstalk/config.yml`, so the EB CLI uploads the bundle.

5. Create the environment. Use a different name if the JAR already runs in `my-app-prod`:

   ```bash
   eb create my-app-prod --elb-type application
   ```

For later releases, repeat step 3 and run `eb deploy`.

A Spring Boot app packaged as a WAR also runs on Tomcat 11, but only at `/` and with the production profile set at startup, see [Spring Boot apps](../traditional-servers#spring-boot-apps). The JAR on the Java SE platform is the simpler choice for Spring Boot.

### Scaling and updates {#scaling-and-updates}

- Elastic Beanstalk doesn't scale to zero, so at least one instance keeps the sessions alive.
- Rolling deployments replace one instance after the other, which ends the sessions on them. Users reload into a fresh session, see [restarts and scaling](../preparing-for-production#restarts-and-scaling). With several instances, an open page can reload twice: first onto an instance that still runs the previous version, then onto the new version when that instance is replaced.
- Instances need outbound access to TCP port `27000` for the license server. The default security group allows all outbound traffic.

### Remove the environment {#remove-the-environment}

To stop the costs after a test, remove the environment with its instances and load balancer:

```bash
eb terminate my-app-prod
```

The S3 bucket that Elastic Beanstalk created for the bundles stays in your account.

## Amazon ECS on Fargate {#amazon-ecs-on-fargate}

ECS on Fargate runs the container image from [Containerization](../containerization) and gives the same stickiness and timeout settings as Elastic Beanstalk. Run the image as an ECS service behind an Application Load Balancer. ECS can also create the load balancer for you, see [Express Mode](#ecs-express-mode).

### Prerequisites {#ecs-prerequisites}

- Docker and the [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- An AWS account with permissions for Amazon Elastic Container Registry (ECR), Amazon ECS, and Elastic Load Balancing, and to create and pass roles in Identity and Access Management (IAM). The permissions for Elastic Beanstalk aren't enough: without `ecr:CreateRepository`, for example, the first command fails with `AccessDeniedException`
- For Express Mode, a default virtual private cloud in the region

### Push the image {#push-the-image}

ECS pulls the image from a registry. With Amazon ECR, the registry address is `<account-id>.dkr.ecr.<region>.amazonaws.com`, and it replaces `<registry>` in the following commands. Create a repository once, sign Docker in, then build and push the image from the project root:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    aws ecr create-repository --repository-name my-app --region <region>
    aws ecr get-login-password --region <region> \
      | docker login --username AWS --password-stdin <registry>
    docker build --platform linux/amd64 -t <registry>/my-app:1 .
    docker push <registry>/my-app:1
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    aws ecr create-repository --repository-name my-app --region <region>
    aws ecr get-login-password --region <region> `
      | docker login --username AWS --password-stdin <registry>
    docker build --platform linux/amd64 -t <registry>/my-app:1 .
    docker push <registry>/my-app:1
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

- The `docker build` command needs the `Dockerfile` from [Containerization](../containerization) in the project root. If you build with the Spring Boot Maven plugin instead, replace the command as described in [Build an image without a Dockerfile](../containerization#build-an-image-without-a-dockerfile).
- `aws sts get-caller-identity --query Account --output text` prints your account ID.
- `--platform linux/amd64` matters when you build on a machine with an Arm processor, such as a Mac with Apple silicon. Without it, the image doesn't start on x86-64 tasks.
- The execution role of the task needs permission to pull the image. The AWS managed policy `AmazonECSTaskExecutionRolePolicy` grants it.
- The sign-in expires after 12 hours. For a new release, sign in again and push the image with a new tag, such as `my-app:2`.

### Set up the service {#set-up-the-service}

Use these settings for the service:

- Give each task at least 1 vCPU and 2 GB of memory.
- Forward the load balancer to container port `8080` through a target group with the target type `ip`.
- Set a health check grace period of 90 seconds, so ECS doesn't replace a task while the app starts.

Then set stickiness and timeouts on the load balancer:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    aws elbv2 modify-target-group-attributes \
      --target-group-arn <target-group-arn> \
      --attributes \
        Key=stickiness.enabled,Value=true \
        Key=stickiness.type,Value=lb_cookie \
        Key=deregistration_delay.timeout_seconds,Value=60
    aws elbv2 modify-load-balancer-attributes \
      --load-balancer-arn <load-balancer-arn> \
      --attributes \
        Key=idle_timeout.timeout_seconds,Value=120
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    aws elbv2 modify-target-group-attributes `
      --target-group-arn <target-group-arn> `
      --attributes `
        "Key=stickiness.enabled,Value=true" `
        "Key=stickiness.type,Value=lb_cookie" `
        "Key=deregistration_delay.timeout_seconds,Value=60"
    aws elbv2 modify-load-balancer-attributes `
      --load-balancer-arn <load-balancer-arn> `
      --attributes `
        "Key=idle_timeout.timeout_seconds,Value=120"
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

Run a Spring Boot image with `SPRING_PROFILES_ACTIVE=prod` and `WEBFORJ_RELOADONSERVERERROR=true`. The Spring Boot image from [Containerization](../containerization) already sets both.

Tasks in private subnets need a NAT gateway to reach the license server on TCP port `27000`. AWS App Runner is closed to new customers, use ECS instead.

### Express Mode {#ecs-express-mode}

ECS Express Mode creates the load balancer, an HTTPS address, and the scaling rules from the image. It turns sticky sessions off, so a webforJ app with more than one task doesn't load until you change the load balancer.

[Push the image](#push-the-image) first. Express Mode also needs two IAM roles, which you create once per account. The execution role pulls the image, and the infrastructure role manages the load balancer. Save the two trust policies:

```json title="execution-trust.json"
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "Service": "ecs-tasks.amazonaws.com" },
      "Action": "sts:AssumeRole"
    }
  ]
}
```

```json title="infrastructure-trust.json"
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "Service": "ecs.amazonaws.com" },
      "Action": "sts:AssumeRole"
    }
  ]
}
```

Then create the roles and attach the AWS managed policies:

<!-- vale Google.CodeLineLength = NO -->

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    aws iam create-role --role-name ecsTaskExecutionRole \
      --assume-role-policy-document file://execution-trust.json
    aws iam attach-role-policy --role-name ecsTaskExecutionRole \
      --policy-arn arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy
    aws iam create-role --role-name ecsInfrastructureRoleForExpressServices \
      --assume-role-policy-document file://infrastructure-trust.json
    aws iam attach-role-policy --role-name ecsInfrastructureRoleForExpressServices \
      --policy-arn arn:aws:iam::aws:policy/service-role/AmazonECSInfrastructureRoleforExpressGatewayServices
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    aws iam create-role --role-name ecsTaskExecutionRole `
      --assume-role-policy-document file://execution-trust.json
    aws iam attach-role-policy --role-name ecsTaskExecutionRole `
      --policy-arn arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy
    aws iam create-role --role-name ecsInfrastructureRoleForExpressServices `
      --assume-role-policy-document file://infrastructure-trust.json
    aws iam attach-role-policy --role-name ecsInfrastructureRoleForExpressServices `
      --policy-arn arn:aws:iam::aws:policy/service-role/AmazonECSInfrastructureRoleforExpressGatewayServices
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

<!-- vale Google.CodeLineLength = YES -->

Each `create-role` command prints the Amazon Resource Name (ARN) of its role. Wait a minute until the roles are active, then create the service. The [AWS guide](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-getting-started.html) describes all options:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    aws ecs create-express-gateway-service --service-name my-app \
      --execution-role-arn <execution-role-arn> \
      --infrastructure-role-arn <infrastructure-role-arn> \
      --primary-container "image=<registry>/my-app:1,containerPort=8080" \
      --health-check-path / --cpu 1024 --memory 2048 \
      --scaling-target "minTaskCount=2,maxTaskCount=2"
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    aws ecs create-express-gateway-service --service-name my-app `
      --execution-role-arn <execution-role-arn> `
      --infrastructure-role-arn <infrastructure-role-arn> `
      --primary-container "image=<registry>/my-app:1,containerPort=8080" `
      --health-check-path / --cpu 1024 --memory 2048 `
      --scaling-target "minTaskCount=2,maxTaskCount=2"
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

Run this command only once. If it fails with `Creation of service was not idempotent`, a service with this name already exists. The output contains the ARN of the service and its address under `ingressPaths`. Open the address when this command prints `COMPLETED`:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    aws ecs describe-services --services my-app \
      --query "services[0].deployments[0].rolloutState" --output text
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    aws ecs describe-services --services my-app `
      --query "services[0].deployments[0].rolloutState" --output text
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

Express Mode switches between two target groups on every deployment. Turn on stickiness for the rule that splits the traffic between them, and for both target groups. Wait until the deployment has finished, because the traffic split changes while it runs.

1. Find the current revision of the service. The output of the create command contains the `serviceArn`:

   <!-- vale off -->
   <Tabs groupId="shell">
     <TabItem value="bash" label="macOS and Linux" default>
       ```bash
       aws ecs describe-express-gateway-service \
         --service-arn <service-arn> --output text \
         --query "service.activeConfigurations[0].serviceRevisionArn"
       ```
     </TabItem>
     <TabItem value="powershell" label="Windows (PowerShell)">
       ```powershell
       aws ecs describe-express-gateway-service `
         --service-arn <service-arn> --output text `
         --query "service.activeConfigurations[0].serviceRevisionArn"
       ```
     </TabItem>
   </Tabs>
   <!-- vale on -->

2. Find the rule with the ARN that the first command printed:

   <!-- vale off -->
   <Tabs groupId="shell">
     <TabItem value="bash" label="macOS and Linux" default>
       ```bash
       aws ecs describe-service-revisions \
         --service-revision-arns <service-revision-arn> --output text \
         --query "serviceRevisions[0].ecsManagedResources.ingressPaths[0].rule.arn"
       ```
     </TabItem>
     <TabItem value="powershell" label="Windows (PowerShell)">
       ```powershell
       aws ecs describe-service-revisions `
         --service-revision-arns <service-revision-arn> --output text `
         --query "serviceRevisions[0].ecsManagedResources.ingressPaths[0].rule.arn"
       ```
     </TabItem>
   </Tabs>
   <!-- vale on -->

3. Print the two target groups of the rule with their weights:

   <!-- vale off -->
   <Tabs groupId="shell">
     <TabItem value="bash" label="macOS and Linux" default>
       ```bash
       aws elbv2 describe-rules --rule-arns <rule-arn> --output json \
         --query "Rules[0].Actions[0].ForwardConfig.TargetGroups"
       ```
     </TabItem>
     <TabItem value="powershell" label="Windows (PowerShell)">
       ```powershell
       aws elbv2 describe-rules --rule-arns <rule-arn> --output json `
         --query "Rules[0].Actions[0].ForwardConfig.TargetGroups"
       ```
     </TabItem>
   </Tabs>
   <!-- vale on -->

4. Create `actions.json` and replace the value of `TargetGroups` with that output:

   ```json title="actions.json"
   [
     {
       "Type": "forward",
       "ForwardConfig": {
         "TargetGroups": [
           { "TargetGroupArn": "<first-target-group-arn>", "Weight": 100 },
           { "TargetGroupArn": "<second-target-group-arn>", "Weight": 0 }
         ],
         "TargetGroupStickinessConfig": {
           "Enabled": true,
           "DurationSeconds": 120
         }
       }
     }
   ]
   ```

   Keep the weight of each target group as printed. The group with weight `100` holds the running tasks, and it changes with every deployment. With swapped weights, the traffic goes to the empty group and the app answers with a `503` error.

5. Apply the rule, then turn on stickiness for both target groups:

   <!-- vale off -->
   <Tabs groupId="shell">
     <TabItem value="bash" label="macOS and Linux" default>
       ```bash
       aws elbv2 modify-rule --rule-arn <rule-arn> --actions file://actions.json
       aws elbv2 modify-target-group-attributes \
         --target-group-arn <first-target-group-arn> \
         --attributes \
           Key=stickiness.enabled,Value=true Key=stickiness.type,Value=lb_cookie
       aws elbv2 modify-target-group-attributes \
         --target-group-arn <second-target-group-arn> \
         --attributes \
           Key=stickiness.enabled,Value=true Key=stickiness.type,Value=lb_cookie
       ```
     </TabItem>
     <TabItem value="powershell" label="Windows (PowerShell)">
       ```powershell
       aws elbv2 modify-rule --rule-arn <rule-arn> --actions file://actions.json
       aws elbv2 modify-target-group-attributes `
         --target-group-arn <first-target-group-arn> `
         --attributes `
           "Key=stickiness.enabled,Value=true" "Key=stickiness.type,Value=lb_cookie"
       aws elbv2 modify-target-group-attributes `
         --target-group-arn <second-target-group-arn> `
         --attributes `
           "Key=stickiness.enabled,Value=true" "Key=stickiness.type,Value=lb_cookie"
       ```
     </TabItem>
   </Tabs>
   <!-- vale on -->

The settings stay in place for later deployments.

:::warning Keep the rule's duration short
After a deployment, the target group of the old release is empty. Open pages whose cookie still points to it get a 503 error, even after a reload, until the cookie expires. With `"DurationSeconds": 120`, open pages move to the new release before the old tasks stop.
:::

A deployment of a new release takes about 10 minutes, because Express Mode shifts the traffic in steps.

To stop the costs after a test, delete the service with its load balancer, then the image:

```bash
aws ecs delete-express-gateway-service --service-arn <service-arn>
aws ecr delete-repository --repository-name my-app --force
```

## Amazon Lightsail containers {#amazon-lightsail-containers}

Lightsail container services run the container image from [Containerization](../containerization) and provide an HTTPS address. They have no sticky sessions, so run exactly one instance.

Uploading an image needs Docker and the [`lightsailctl` plugin](https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-install-software.html) next to the AWS CLI. Create the service with a scale of 1:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    aws lightsail create-container-service --service-name my-app \
      --power micro --scale 1
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    aws lightsail create-container-service --service-name my-app `
      --power micro --scale 1
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

The service takes a few minutes to start. When `aws lightsail get-container-services --service-name my-app` shows the state `READY`, build the image with a version tag from the project root and upload it:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    docker build --platform linux/amd64 -t my-app:1 .
    aws lightsail push-container-image --service-name my-app \
      --label app --image my-app:1
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    docker build --platform linux/amd64 -t my-app:1 .
    aws lightsail push-container-image --service-name my-app `
      --label app --image my-app:1
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

The command prints the name of the uploaded image, such as `:my-app.app.1`. Use it in the deployment:

```json title="deployment.json"
{
  "serviceName": "my-app",
  "containers": {
    "app": {
      "image": ":my-app.app.1",
      "ports": { "8080": "HTTP" }
    }
  },
  "publicEndpoint": {
    "containerName": "app",
    "containerPort": 8080,
    "healthCheck": {
      "path": "/",
      "intervalSeconds": 30,
      "timeoutSeconds": 10,
      "unhealthyThreshold": 10
    }
  }
}
```

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    aws lightsail create-container-service-deployment \
      --cli-input-json file://deployment.json
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    aws lightsail create-container-service-deployment `
      --cli-input-json file://deployment.json
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

The address answers with a `404` or `503` error until the deployment is active, which takes a few minutes. This command prints `ACTIVE` when the app is ready:

<!-- vale off -->
<Tabs groupId="shell">
  <TabItem value="bash" label="macOS and Linux" default>
    ```bash
    aws lightsail get-container-services --service-name my-app \
      --query "containerServices[0].currentDeployment.state" --output text
    ```
  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">
    ```powershell
    aws lightsail get-container-services --service-name my-app `
      --query "containerServices[0].currentDeployment.state" --output text
    ```
  </TabItem>
</Tabs>
<!-- vale on -->

For a new release, build the image with a new tag such as `my-app:2`, upload it, change the image name in `deployment.json`, and run the deployment again. Open pages reload by themselves.

| Setting | Why |
|---|---|
| `scale` | Without sticky sessions, a second instance breaks the app, see [sticky sessions](../preparing-for-production#sticky-sessions) |
| `power` | Micro is the smallest size with enough memory for the JVM. It has a quarter of a vCPU, so the app takes about 45 seconds to start and the first page load is slow. Choose a larger size for production |
| `healthCheck` | By default, Lightsail replaces a container after two failed checks five seconds apart, which is shorter than the app needs to start |

The load balancer keeps the open request of the browser for the default 50-second heartbeat, so `webforj.clientHeartbeatRate` needs no change.

The service costs money as long as it exists. To remove it after a test:

```bash
aws lightsail delete-container-service --service-name my-app
```
