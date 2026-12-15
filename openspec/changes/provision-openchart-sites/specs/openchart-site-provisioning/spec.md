## ADDED Requirements

### Requirement: Owner starts automatic provisioning
On an enabled QA site the system SHALL allow only the saved practice's authorized administrator to start its openChart site, using only the selected practice identifier.

#### Scenario: Two new practices
- **GIVEN** two saved practices and no chart sites
- **WHEN** each owner clicks Start with openChart in My Practice
- **THEN** each practice receives its own openChart site, database and confirmed workspace without operator input
- **AND** each owner sees Connected after reload

#### Scenario: Another practice is selected
- **WHEN** an owner with provider access switches to another practice
- **THEN** they cannot provision that practice or inspect its provisioning state

### Requirement: Safe retries and truthful status
The system SHALL keep one durable allocation per practice, show progress while creating it and report Connected only after the matching peer confirms the workspace.

#### Scenario: Duplicate or interrupted request
- **WHEN** the owner resubmits during creation or after success
- **THEN** the same allocation is returned without creating another site

#### Scenario: Incomplete installation
- **WHEN** the worker cannot confirm the chart site
- **THEN** the owner sees no successful connection and the destination remains reserved for that practice

### Requirement: Independent chart data
The system SHALL keep clinical data and exchange authority separate for each pair.

#### Scenario: Same patient identifier in different offices
- **GIVEN** two provisioned sites holding different synthetic patients with the same local identifier
- **WHEN** a clinician signs one linked visit
- **THEN** the correct practice can read the signed facts and the other practice remains on hold
- **AND** each site contains only its own patient and refuses the other site's encounter
