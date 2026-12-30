---
title: "Protecting Credentials and Device Identity in Embedded Products"
description: "How to design defensive protection for embedded device credentials: inventory secrets, give each device its own identity, choose secure storage, control provisioning and plan rotation and retirement."
date: 2027-01-08T08:00:00+01:00
category: "firmware"
metaTitle: "Protecting Credentials in Embedded Devices"
ogImage: "/blog/og/device-credentials.png"
author: "Embedded Consultants Engineering Team"
tags: ["embedded security", "firmware", "security", "provisioning", "manufacturing"]
definition: "Embedded device credential management is the set of design and production processes that create, store, use, replace and remove the keys, certificates and passwords a device uses to prove its identity and protect its data."
takeaways:
  - "List every credential the product uses, where it is created, where it is stored and who can access it."
  - "Give each device its own identity so that one compromised or exposed unit does not affect the whole product line."
  - "Keep secrets out of source code, shared firmware images, logs and test scripts."
  - "Provisioning in manufacturing needs controlled access and records, without recording the secret values themselves."
  - "Plan rotation, revocation, repair and end-of-life handling before the first units are built."
faq:
  - q: "Should every embedded device have unique credentials?"
    a: "Where the design allows it, yes. Unique credentials limit the effect of exposing one device, and they let a service revoke a single unit without changing credentials across the whole fleet."
  - q: "Where should an embedded device store cryptographic keys?"
    a: "Options include a dedicated secure element, a trusted platform module, protected areas of a microcontroller, or encrypted storage whose key is held by a hardware protection feature. The choice depends on the threat model, cost and the processor."
  - q: "What is device provisioning?"
    a: "Provisioning is the process of installing a device's identity, credentials and initial configuration, usually during manufacturing or commissioning. It should verify that the correct data reached the correct unit."
  - q: "Can firmware updates include device-specific keys?"
    a: "A firmware image is usually shared across many devices, so it should not contain device-specific private keys or shared secret credentials. Store those separately in a protected area that survives updates."
---
An embedded product protects its credentials when each device has only the secrets it needs, those secrets are stored where unauthorized software and users cannot read them, and the product has a controlled way to provision, replace and retire them. A common weakness is simpler than a cryptographic failure: the same key copied into every firmware image, or a password left in a configuration file during production.

This article describes defensive design for device credentials. It complements the update-specific measures in [firmware architecture for OTA updates](/blog/firmware-architecture-ota-updates/).

## Inventory the credentials first

Start by listing the secrets and identities in the product:

- Device identity keys or certificates used to authenticate to other systems
- Network credentials supplied by the installer or user
- Keys that encrypt stored data
- Public keys used to verify firmware, and the private keys used to sign it
- Credentials used by manufacturing and service tools

For each item, record who creates it, where it is stored, which component uses it, how long it should remain valid and what happens if it is lost. Include supporting systems, such as a backend that registers devices, because the device and that system must agree on how identity is checked.

## Decide what the product must protect against

Write a short threat model: which assets matter, who should have access, and which situations the design should withstand. A device installed where anyone can physically reach it faces different conditions from equipment inside a controlled cabinet. Consider lost or stolen units, returned units, manufacturing access and the supporting services the device connects to.

Use the result to set priorities. Not every product needs the same hardware, but every connected product should avoid default or shared credentials.

## Give each device its own identity

- Generate or assign unique credentials per unit
- Avoid shipping a common password that every installer must remember to change
- If initial user credentials are needed, make them unique and require controlled setup
- Generate keys with a random source suitable for cryptographic use
- Where supported, generate a private key inside the protected hardware so it never leaves it

Unique identity also helps service and operations: a single device can be revoked or replaced without affecting others.

## Choose storage according to the risk

| Storage option | Characteristics |
|---|---|
| Dedicated secure element or trusted platform module | Separate hardware that can hold keys and perform protected operations |
| Microcontroller security features | Protected flash, secure storage or isolated execution areas, depending on the device |
| Encrypted external flash | Protects data at rest if the encryption key itself is stored securely |
| Unprotected internal or external storage | Easy to implement, but offers little protection if the device or its firmware is accessed |

Check the processor's security features during selection; see [how to choose a microcontroller](/blog/how-to-choose-a-microcontroller/). Keep private signing keys for firmware off the devices entirely. Devices normally need only the corresponding public key to verify an update.

## Control provisioning in manufacturing

Provisioning brings factory equipment and operators into contact with sensitive data.

- Define which station creates or installs each credential
- Restrict access to provisioning tools and accounts
- Transfer credentials over protected channels
- Verify completion without displaying or logging secret values
- Record only non-secret data for traceability, such as serial number, certificate identifier and result
- Lock development access as part of the production sequence, and verify the lock

Decide what happens to units that fail provisioning or are scrapped afterward. Their identities should be invalidated so they cannot be used later. Debug access decisions are discussed in [debug and programming access](/blog/debug-programming-access-jtag-swd/).

## Keep secrets out of everyday software paths

- Do not commit secrets to source control; scan repositories and build artifacts for accidental additions
- Use separate credentials and signing material for development and production
- Remove secrets from diagnostic logs, crash records and error messages
- Limit which firmware modules and processes can use each key
- Store credentials separately from firmware so updates do not overwrite them unintentionally

If a supporting mobile app or backend is part of the system, apply the same rule there: a device secret should not be embedded in an app distributed to users.

## Plan rotation, repair and retirement

Credentials may need to change during the product's life because certificates expire, a key is suspected to be exposed, or ownership changes.

- Define how new credentials are issued and how old ones are revoked
- Check whether certificate validation depends on a reliable time source
- Provide a controlled way to reset user credentials when the device changes owner
- Define how returned units are handled, and erase user data before repair or reuse where appropriate
- Decide how a device is decommissioned and removed from connected services

## Verify the design before release

- Review the credential inventory against the actual firmware and production process
- Confirm that released images contain no private or shared secrets
- Check that two production units have different identities
- Verify that debug and service access match the intended production settings
- Test credential replacement and factory reset on release hardware
- Recheck after hardware, storage or manufacturing changes

Document the provisioning and locking steps in [the design handover package](/blog/design-handover-package-manufacturing/).

## A credential protection checklist

- All credentials and their lifecycle inventoried
- Threat model and protection priorities written down
- Unique identity per device, with no shared default secrets
- Storage chosen for the risk and the available hardware
- Manufacturing provisioning controlled and verified
- Secrets excluded from source code, images and logs
- Rotation, ownership transfer and retirement defined
- Release checks completed on production-configured units

## How we help

Embedded Consultants designs protective measures for devices across [embedded software](/services/embedded-software/), [embedded firmware](/services/embedded-firmware/), [PCB design](/services/pcb-design/) and [mechanical design](/services/mechanical-design/). Our [plug-in team](/plug-in-team/) approach starts with a written view of the risks in your product.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
