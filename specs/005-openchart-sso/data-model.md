# Data model

An active OpenPractice Practice Access row and one linked OpenPractice Identity authorize a clinician at a connected practice. A short-lived intent holds the expected peer and subject digest. The chart DB maps that verified identity to one local clinician with a limited role. Requesting the workspace rechecks the assignment through the practice site. Removing a membership preserves other sites' bindings.
