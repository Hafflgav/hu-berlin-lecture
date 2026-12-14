package io.miragon.workshop.trip;

import io.camunda.client.annotation.Deployment;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Starts the job workers of the business trip.
 *
 * <p>In the workshop you deploy the process from the BPMN Modeler in your IDE, so the deployment
 * below is switched off in application.yaml. With {@code camunda.client.deployment.enabled=true}
 * (set in application-saas.yaml) the app deploys the model and its forms from
 * src/main/resources/process on every start; the engine skips files that have not changed since
 * the last deployment.
 */
@SpringBootApplication
@Deployment(resources = {"classpath*:/process/*.bpmn", "classpath*:/process/*.form"})
public class TripApplication {

    public static void main(String[] args) {
        SpringApplication.run(TripApplication.class, args);
    }
}
