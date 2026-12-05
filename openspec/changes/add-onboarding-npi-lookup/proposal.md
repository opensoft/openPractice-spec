## Why

New Practice uses organization NPIs to look up practice details. PracticeLab QA also needs to load synthetic practice fixtures without sending their identifiers to CMS.

## What Changes

- Send numeric organization NPIs to CMS NPPES. In QA, use an uppercase S prefix to look up synthetic practice fixtures and preserve that prefix when saving.

## Capabilities

### New Capabilities

- `service-location-register` (SL-11) governs organization NPI and synthetic fixture lookups in New Practice.
