# Workflow Automation Guide

## Overview

The workflow automation engine allows you to automate repetitive tasks based on triggers and conditions.

## Workflow Structure

```json
{
  "name": "Auto-assign high-value deals",
  "triggerType": "deal_created",
  "conditions": {
    "operator": "AND",
    "rules": [
      { "field": "value", "operator": "greater_than", "value": 10000 },
      { "field": "stage", "operator": "equals", "value": "lead" }
    ]
  },
  "actions": [
    {
      "type": "update_field",
      "data": { "field": "assignedToId", "value": "manager-id" }
    },
    {
      "type": "create_task",
      "data": {
        "title": "Review high-value deal: {{title}}",
        "description": "Deal worth {{value}} {{currency}} requires review",
        "priority": "high",
        "assignedToId": "manager-id"
      }
    }
  ]
}
```

## Trigger Types

- `deal_created` - When a new deal is created
- `deal_stage_changed` - When deal moves to new stage
- `contact_created` - When a new contact is added
- `task_completed` - When a task is marked complete

## Condition Operators

### Comparison
- `equals` - Exact match
- `not_equals` - Not equal
- `greater_than` - Numeric comparison
- `less_than` - Numeric comparison
- `greater_than_or_equal` - Numeric comparison
- `less_than_or_equal` - Numeric comparison

### String/Array
- `contains` - String includes or array contains
- `not_contains` - Opposite of contains

### Empty Checks
- `is_empty` - Null, undefined, or empty string
- `is_not_empty` - Has a value

## Logical Operators

- `AND` - All rules must match
- `OR` - At least one rule must match

## Actions

### update_field
Update a field on the entity:
```json
{
  "type": "update_field",
  "data": {
    "field": "priority",
    "value": "high"
  }
}
```

### create_task
Create a new task:
```json
{
  "type": "create_task",
  "data": {
    "title": "Follow up on {{title}}",
    "priority": "medium",
    "assignedToId": "user-id",
    "dueDate": "2024-03-01"
  }
}
```

### send_notification
Send a notification:
```json
{
  "type": "send_notification",
  "data": {
    "message": "New deal created: {{title}}"
  }
}
```

### webhook
Call external webhook:
```json
{
  "type": "webhook",
  "data": {
    "url": "https://example.com/webhook",
    "method": "POST"
  }
}
```

## Template Variables

Use `{{field}}` syntax to reference entity fields:
- `{{title}}` - Deal title
- `{{value}}` - Deal value
- `{{currency}}` - Deal currency
- `{{stage}}` - Deal stage

## Examples

### Auto-create follow-up task

```json
{
  "name": "Create follow-up for qualified leads",
  "triggerType": "deal_stage_changed",
  "conditions": {
    "operator": "AND",
    "rules": [
      { "field": "stage", "operator": "equals", "value": "qualified" }
    ]
  },
  "actions": [
    {
      "type": "create_task",
      "data": {
        "title": "Schedule demo for {{title}}",
        "priority": "high",
        "assignedToId": "{{assignedToId}}"
      }
    }
  ]
}
```

### Escalate stale deals

```json
{
  "name": "Escalate stale high-value deals",
  "triggerType": "deal_created",
  "conditions": {
    "operator": "AND",
    "rules": [
      { "field": "value", "operator": "greater_than", "value": 50000 },
      { "field": "stage", "operator": "equals", "value": "proposal" }
    ]
  },
  "actions": [
    {
      "type": "update_field",
      "data": { "field": "probability", "value": 75 }
    },
    {
      "type": "send_notification",
      "data": {
        "message": "High-value deal needs attention: {{title}}"
      }
    }
  ]
}
```
