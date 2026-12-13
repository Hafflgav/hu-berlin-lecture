package io.miragon.workshop.traffic;

import io.camunda.client.CamundaClient;
import io.camunda.zeebe.model.bpmn.Bpmn;
import io.camunda.zeebe.model.bpmn.BpmnModelInstance;
import io.camunda.zeebe.model.bpmn.instance.Process;
import io.camunda.zeebe.model.bpmn.instance.TimeDuration;
import io.camunda.zeebe.model.bpmn.instance.zeebe.ZeebeFormDefinition;
import io.camunda.zeebe.model.bpmn.instance.zeebe.ZeebeTaskDefinition;
import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Builds the generator's own copy of the finished process (solutions/block-3, copied in at build
 * time) and deploys it: other process id, job types with the prefix "sim.", a short reminder
 * timer and no forms, because the simulated approver needs none.
 */
@Component
class SimulatedProcess {

    static final String PROCESS_ID = "business-trip-sim";
    static final String JOB_TYPE_PREFIX = "sim.";

    private final CamundaClient client;
    private final Settings settings;

    SimulatedProcess(CamundaClient client, Settings settings) {
        this.client = client;
        this.settings = settings;
    }

    int deploy() {
        BpmnModelInstance model = read();
        Process process = model.getModelElementsByType(Process.class).iterator().next();
        process.setId(PROCESS_ID);
        process.setName("Business trip (simulated)");
        model.getModelElementsByType(ZeebeTaskDefinition.class)
                .forEach(task -> task.setType(JOB_TYPE_PREFIX + task.getType()));
        model.getModelElementsByType(TimeDuration.class)
                .forEach(duration -> duration.setTextContent(settings.reminderAfter));
        List.copyOf(model.getModelElementsByType(ZeebeFormDefinition.class))
                .forEach(form -> form.getParentElement().removeChildElement(form));
        Bpmn.validateModel(model);

        return client.newDeployResourceCommand()
                .addProcessModel(model, PROCESS_ID + ".bpmn")
                .send()
                .join()
                .getProcesses()
                .getFirst()
                .getVersion();
    }

    private BpmnModelInstance read() {
        try (InputStream in = getClass().getResourceAsStream("/model/business-trip.bpmn")) {
            if (in == null) {
                throw new IllegalStateException("model/business-trip.bpmn is missing: build with ./mvnw first");
            }
            return Bpmn.readModelFromStream(in);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }
}
