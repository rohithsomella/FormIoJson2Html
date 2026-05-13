# FORMIOJ2H

## JSON to HTML Dynamic Form Renderer

A dynamic **Form.io JSON → HTML Converter** built using:

* Vanilla JavaScript
* HTML5
* CSS3
* Bootstrap
* jQuery

This project converts complex **Form.io schema JSON** into fully working HTML forms with:

* Dynamic rendering
* Live preview dialog
* Data population
* DataGrid support
* Nested layouts
* Tabs
* Panels
* Tables
* Responsive layouts

---

# Project Folder Structure

```plaintext
FORMIOJ2H/
│
├── css/
│   ├── Form.css
│   ├── Formio_Template.css
│   └── index.css
│
├── html/
│   └── Form.html
│
├── js/
│   ├── Converter.js
│   ├── Form.js
│   └── index.js
│
├── favicon.png
└── index.html
```

---

# Project Architecture

```plaintext
User JSON
    ↓
index.html
    ↓
Converter.js
    ↓
Generated HTML
    ↓
localStorage
    ↓
Form.html
    ↓
Form.js
    ↓
Dynamic Rendered Form
```

---

# Main Files Explanation

# 1. `index.html`

Main application UI. 

Contains:

* JSON input editor
* Upload JSON option
* HTML output viewer
* Populate data editor
* Live preview iframe
* Preview dialog modal

---

## Responsibilities

### JSON Upload

```html
<input type="file" id="jsonFile">
```

### JSON Editor

```html
<textarea id="jsonInput"></textarea>
```

### HTML Output

```html
<textarea id="htmloutput"></textarea>
```

### Populate Data

```html
<textarea id="populatingDataInput"></textarea>
```

### Live Preview

```html
<iframe id="j2hPreviewFrame"></iframe>
```

---

# 2. `js/index.js`

Handles:

* JSON file upload
* Extracting Form Main Container
* Reading uploaded files
* Auto-filling JSON editor



---

## Main Flow

### Upload JSON

```javascript
extractMainContainer(jsonFile)
```

### Detect Form Key Dynamically

```javascript
Object.keys(data.forms || {})[0]
```

### Extract Components

```javascript
data.forms?.[formKey]?.components
```

### Find Main Container

```javascript
c.label === "Form Main Container"
```

---

# 3. `js/Converter.js`

Core engine of the entire project. 

This file converts Form.io JSON schema into dynamic HTML.

---

# Responsibilities

## Component Parsing

Parses every Form.io component dynamically.

---

## Recursive Rendering

Uses recursion to render nested layouts.

Example:

```plaintext
Panel
 └── Columns
      └── Components
```

---

## Dynamic HTML Generation

Creates HTML at runtime.

No static templates used.

---

# Main Engine

```javascript
formioToHtml(formJson)
```

---

# Important Internal Functions

| Function               | Purpose                       |
| ---------------------- | ----------------------------- |
| `parseComponents()`    | Recursively render components |
| `applyLabelPosition()` | Dynamic label placement       |
| `getAttributes()`      | Dynamic HTML attributes       |
| `getHidden()`          | Visibility handling           |
| `getConditional()`     | Conditional rendering         |
| `getLogic()`           | Logic metadata                |
| `wrapPrefixSuffix()`   | Prefix/suffix support         |

---

# Supported Components

| Component    | Supported |
| ------------ | --------- |
| TextField    | Yes       |
| TextArea     | Yes       |
| Number       | Yes       |
| Checkbox     | Yes       |
| Radio        | Yes       |
| Select       | Yes       |
| SelectBoxes  | Yes       |
| DateTime     | Yes       |
| Button       | Yes       |
| Content      | Yes       |
| HTML Element | Yes       |
| Fieldset     | Yes       |
| Table        | Yes       |
| DataGrid     | Yes       |
| Container    | Yes       |
| Columns      | Yes       |
| Panel        | Yes       |
| Tabs         | Yes       |
| Signature    | Yes       |

---

# Advanced Features Implemented

# 1. Recursive Component Engine

```javascript
parseComponents(c.components)
```

Used for:

* Nested layouts
* Panels
* Containers
* Tabs
* Columns

---

# 2. Dynamic Grid Engine

Supports:

* Add row
* Remove row
* Populate rows dynamically

Example:

```javascript
addRow()
removeRow()
populateGrid()
```

---

# 3. Dynamic Label Positioning

Supports:

* Top
* Bottom
* Left
* Right

```javascript
applyLabelPosition()
```

---

# 4. Conditional Rendering

Supports:

```javascript
data-when
data-eq
data-show
```

---

# 5. Runtime HTML Injection

Generated HTML stored in:

```javascript
localStorage
```

Keys:

```javascript
generatedFormHtml
generatedPopulateData
```

---

# 4. `js/Form.js`

Handles runtime behavior after rendering. 

---

# Features

## Panel Expand/Collapse

```javascript
togglePanel()
```

---

## Tabs Switching

```javascript
showTab()
```

---

## Dynamic Grid Rows

```javascript
addRow()
removeRow()
```

---

## Form Population

```javascript
populateForm(payload)
```

---

## Grid Population

```javascript
populateGrid(key, arr)
```

---

# Data Population Supported

## Simple Fields

```json
{
  "firstName": "Rohith"
}
```

---

## Nested Objects

```json
{
  "address": {
    "city": "Hyderabad"
  }
}
```

---

## Checkbox Arrays

```json
{
  "hobbies": ["music", "games"]
}
```

---

## DataGrid Arrays

```json
{
  "medications": [
    {
      "name": "Paracetamol",
      "dose": "500mg"
    }
  ]
}
```

---

# 5. `html/Form.html`

Preview renderer page. 

Loads:

* Bootstrap
* jQuery
* Form CSS
* Runtime JS

---

# Included Libraries

```html
Bootstrap 5
jQuery
jQuery UI
Form.io CSS
```

---

# 6. `css/index.css`

Modern dark-theme UI styling. 

---

# Features

* Glassmorphism cards
* Dark editor UI
* Responsive layout
* Toggle switch UI
* Preview modal
* Custom buttons
* Mobile responsive

---

# UI Sections

| Section        | Purpose        |
| -------------- | -------------- |
| Header         | Branding       |
| JSON Card      | JSON editor    |
| Populate Card  | Mapping data   |
| HTML Output    | Generated HTML |
| Preview Dialog | Live preview   |

---

# 7. `css/Formio_Template.css`

Main reusable form styling system. 

This is the biggest styling engine in the project.

---

# Contains

## Utility Classes

Examples:

```css
.fc-width50
.pad-10
.mt-10
.text-center
```

---

## Grid Systems

```css
.bordered-grid-layout
```

---

## Table Systems

```css
.tableAlternate
.custom-stripped-table
```

---

## Panel Styling

```css
.custom-panel
```

---

## Datagrid Styling

```css
.datagrid-table
```

---

## Responsive Layout Utilities

Supports:

* Multi-column layouts
* Responsive tables
* Nested layouts

---

# 8. `css/Form.css`

Additional styling for:

* Tabs
* Striped rows
* Active tab states



---

# How To Run

# Step 1

Clone/download project.

---

# Step 2

Open project folder.

---

# Step 3

Run using local server.

Examples:

* VS Code Live Server
* IIS
* XAMPP

---

# Step 4

Open:

```plaintext
index.html
```

---

# How To Use

# 1. Upload JSON

Click:

```plaintext
Upload
```

OR paste directly into:

```plaintext
JSON Input
```

---

# 2. Submit Form

Click:

```plaintext
Submit & Preview
```

This:

* Converts JSON
* Generates HTML
* Opens preview dialog

---

# 3. View Generated HTML

Enable:

```plaintext
Show HTML Output
```

---

# 4. Populate Data

Paste payload JSON into:

```plaintext
Data to Populate
```

Then click:

```plaintext
Populate Data
```

---

# Internal Code Flow

# PHASE 1 — Upload JSON

Handled in:

```plaintext
js/index.js
```

Reads uploaded JSON file.

---

# PHASE 2 — Extract Form Container

Extracts:

```javascript
Form Main Container
```

---

# PHASE 3 — Convert JSON → HTML

Handled in:

```plaintext
js/Converter.js
```

Uses recursive rendering engine.

---

# PHASE 4 — Save Generated HTML

Stored using:

```javascript
localStorage.setItem()
```

---

# PHASE 5 — Open Preview

Loads:

```plaintext
html/Form.html
```

inside iframe dialog.

---

# PHASE 6 — Runtime Rendering

Handled in:

```plaintext
js/Form.js
```

Adds:

* Tabs
* Panels
* Dynamic rows
* Populate data

---

# Technologies & Concepts Used

# Frontend Technologies

| Technology   | Usage          |
| ------------ | -------------- |
| HTML5        | Structure      |
| CSS3         | Styling        |
| JavaScript   | Logic          |
| Bootstrap    | Grid/layout    |
| jQuery       | DOM helpers    |
| LocalStorage | State transfer |

---

# Programming Concepts Used

| Concept                    | Usage              |
| -------------------------- | ------------------ |
| Recursive Rendering        | Nested components  |
| Dynamic DOM Generation     | Runtime forms      |
| Schema Driven UI           | JSON-controlled UI |
| Dynamic Data Mapping       | Populate payload   |
| Component Rendering Engine | Generic rendering  |
| Runtime State Handling     | localStorage       |
| Dynamic Tables             | Datagrid           |
| Conditional Rendering      | Show/hide          |

---

# Complexity Level

# Overall Complexity

```plaintext
Medium → Advanced Frontend Architecture
```

---

# Advanced Ideas Implemented

## Dynamic Schema Renderer

Entire UI controlled using JSON.

---

## Recursive Tree Traversal

Nested component parsing.

---

## Dynamic DataGrid Engine

Runtime row creation/removal.

---

## Dynamic Layout System

Supports:

* Columns
* Tables
* Panels
* Tabs
* Nested containers

---

## Generic Rendering Engine

Single parser handles all components.

---

# Why This Project Is Helpful

# For Developers

* Fast form rendering
* Reusable architecture
* Easy debugging
* No framework dependency

---

# For Healthcare/EHR Projects

Very useful because:

* Healthcare forms are huge
* Highly nested structures
* Dynamic grids common
* Form.io schemas widely used

---

# For QA Teams

* Quick payload testing
* Validate UI rendering
* Test nested forms

---

# Advantages

* Lightweight
* Dynamic
* Reusable
* Beginner friendly
* Works offline
* No backend required
* Easy customization
* Fast rendering

---

# Current Limitations

* No backend persistence
* Limited validations
* Some Form.io components unsupported
* Large JSON may affect performance

---

# Future Improvements

Possible future features:

* Validation engine
* Drag & drop builder
* Export to PDF
* Theme system
* Accessibility improvements
* Backend API integration
* Form submission engine
* Component plugins

---

# Best Use Cases

* EHR Applications
* Healthcare Forms
* Enterprise Forms
* Dynamic Survey Systems
* Admin Dashboards
* Form.io Migration
* Prototype Builders

---

# Conclusion

FORMIOJ2H is a powerful schema-driven form rendering engine that converts complex Form.io JSON into fully dynamic HTML forms using only:

* HTML
* CSS
* Vanilla JavaScript

The project demonstrates advanced frontend engineering concepts like:

* Recursive rendering
* Dynamic DOM generation
* Schema-driven architecture
* Generic component systems
* Runtime form engines

while still keeping the system lightweight, reusable, and framework independent.
