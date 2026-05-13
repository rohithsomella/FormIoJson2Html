  function formioToHtml(formJson) {
 	let currentContainerClass = "";
 	let attrClassGlobal = "";

 	// #region Common Get Functions
 	function getLabel(c) {
 		if (c.hideLabel) return "";
 		if (!c.label) return "";
 		if (c.labelPosition === "bottom") return "";
 		return `<label>${c.label}</label>`;
 	}

 	// function getHidden(c) {
 	//   let style = "";
 	//   // hidden flag
 	//   if (c.hidden || c.hide) {
 	//     style += "display:none;";
 	//   }

 	//    // customClass contains d-none
 	//     if (c.customClass && c.customClass.includes("d-none")) {
 	//       style += "display:none;";
 	//     }
 	//   // if style already exists in attributes
 	//   if (c.attributes && c.attributes.style) {
 	//     style += c.attributes.style;
 	//   }
 	//   if (style !== "") {
 	//     return `style="${style}"`;
 	//   }
 	//   return "";
 	// }
 	function getHidden(c) {

 		let styles = [];

 		// hidden flag
 		if (c.hidden || c.hide) {
 			styles.push("display:none !important");
 		}

 		// customClass d-none
 		if (c.customClass && c.customClass.includes("d-none")) {
 			styles.push("display:none !important");
 		}

 		// existing style
 		if (c.attributes && c.attributes.style) {
 			styles.push(c.attributes.style);
 		}

 		if (styles.length > 0) {
 			return `style="${styles.join(";")}"`;
 		}

 		return "";
 	}

 	function getBottomLabel(c) {
 		if (c.hideLabel) return "";
 		if (!c.label) return "";
 		if (c.labelPosition === "bottom") {
 			return `<label>${c.label}</label>`;
 		}
 		return "";
 	}

 	function getRequired(c) {
 		return c.validate && c.validate.required ? "required" : "";
 	}

 	function getDisabled(c) {
 		return c.disabled ? "disabled" : "";
 	}

 	function getValue(c) {
 		return c.defaultValue ? `value="${c.defaultValue}"` : "";
 	}

 	// function getAttributes(c) {
 	//   if (!c.attributes) return "";
 	//   let attr = "";
 	//   for (let k in c.attributes) {
 	//     attr += `${k}="${c.attributes[k]}" `;
 	//   }
 	//   return attr;
 	// }

 	function getAttributes(c) {

 		attrClassGlobal = "";

 		if (!c.attributes) return "";

 		let attr = "";

 		for (let k in c.attributes) {

 			if (k === "class") {

 				// store globally
 				attrClassGlobal = c.attributes[k];

 				continue;
 			}

 			attr += `${k}="${c.attributes[k]}" `;
 		}

 		return attr;
 	}

 	function getConditional(c) {
 		if (!c.conditional) return "";
 		return `
      data-when="${c.conditional.when || ""}"
      data-eq="${c.conditional.eq || ""}"
      data-show="${c.conditional.show}"
    `;
 	}

 	function getTooltip(c) {
 		if (!c.tooltip) return "";
 		return `title="${c.tooltip}"`;
 	}

 	function getMask(c) {
 		if (!c.inputMask) return "";
 		return `data-mask="${c.inputMask}"`;
 	}

 	function getLogic(c) {
 		if (!c.logic) return "";
 		return `data-logic='${JSON.stringify(c.logic)}'`;
 	}

 	function getDescription(c) {
 		if (!c.description) return "";
 		return `<small>${c.description}</small>`;
 	}

 	function getPlaceholder(c) {
 		return c.placeholder ? `placeholder="${c.placeholder}"` : "";
 	}

 	function getChecked(c, value) {
 		if (!c.defaultValue) return "";
 		if (Array.isArray(c.defaultValue)) {
 			return c.defaultValue.includes(value) ? "checked" : "";
 		}
 		return c.defaultValue === value ? "checked" : "";
 	}

 	function getReadonly(c) {
 		return c.readOnly ? "readonly" : "";
 	}

 	// function getClass(c) {
 	//   return c.customClass ? `class="${c.customClass}"` : "";
 	// }

 	function getClass(c) {

 		let theme =
 			c.theme ? `btn-${c.theme}` : "";

 		let size =
 			c.size === "sm" ? "btn-sm" :
 			c.size === "lg" ? "btn-lg" : "";

 		let custom = c.customClass || "";

 		let attr = attrClassGlobal || "";

 		let finalClass =
 			`${theme} ${size} ${custom} ${attr}`.trim();

 		attrClassGlobal = "";

 		return finalClass ?
 			`class="${finalClass}"` :
 			"";
 	}

 	function getStyle(c) {
 		if (!c.style) return "";
 		return `style="${c.style}"`;
 	}

 	function getTabIndex(c) {
 		return c.tabindex ? `tabindex="${c.tabindex}"` : "";
 	}

 	function getName(c) {
 		return c.key ? `name="${c.key}"` : "";
 	}

 	function getMultiple(c) {
 		return c.multiple ? "multiple" : "";
 	}

 	function getMinMax(c) {
 		let s = "";
        if (c.validate && c.validate.min)
 			s += `min="${c.validate.min}" `;
 		if (c.validate && c.validate.max)
 			s += `max="${c.validate.max}" `;
 		return s;
 	}

 	function getPattern(c) {
 		if (!c.validate || !c.validate.pattern) return "";
 		return `pattern="${c.validate.pattern}"`;
 	}

 	function getTitle(c) {
 		return c.title ? `title="${c.title}"` : "";
 	}

 	function wrapPrefixSuffix(c, input) {
 		let prefix = c.prefix ? `<span>${c.prefix}</span>` : "";
 		let suffix = c.suffix ? `<span>${c.suffix}</span>` : "";
 		return `<div>${prefix}${input}${suffix}</div>`;
 	}

	function hasBorderedGridLayout(c, extraClass) {
		let custom = (c && c.customClass) ? c.customClass : "";
		let attrs = (c && c.attributes && c.attributes.class) ? c.attributes.class : "";
		let extra = extraClass || "";
		let all = `${custom} ${attrs} ${extra}`;
		return all.indexOf("bordered-grid-layout") !== -1;
	}
 	//#endregion

 	//#region LABEL POSITIONS
 	function applyLabelPosition(c, inputHtml) {
 		let label = "";

 		if (!c.hideLabel && c.label) {
 			label = `<label>${c.label}</label>`;
 		}

 		// default label position = top
 		let pos = c.labelPosition != null
                        ? c.labelPosition
                        : "top";

 		// TOP (default)
 		if (pos === "top") {
 			return `
          <div style="display:block; width:100%;">
            ${label}
            ${inputHtml}
          </div>
        `;
 		}

 		// BOTTOM
 		if (pos === "bottom") {
 			return `
          ${inputHtml}
          ${label}
        `;
 		}

 		// LEFT
 		if (pos === "left-left" || pos === "left-right") {

 			let w = c.labelWidth || 40;

 			return `
    <div style="display:flex; gap:5px; align-items:flex-start; width:100%;">
      <label style="width:${w}%; min-width:0;">
        ${c.label || ""}
      </label>
      <div style="flex:1; min-width:0;">
        ${inputHtml}
      </div>
    </div>
  `;
 		}

 		// RIGHT
 		if (pos === "right-left" || pos === "right-right") {
 			let w = c.labelWidth || 4;
 			return `
          <div style="display:flex; gap:10px; align-items:flex-start;">
            <div style="flex:1">
              ${inputHtml}
            </div>
            <label style="width:${w + 10}%">
              ${c.label || ""}
            </label>
          </div>
        `;
 		}

 		return inputHtml;
 	}
 	//#endregion

 	//#region PARSE COMPONENTS FUNCTION
 	function parseComponents(arr) {

 		if (!arr) return "";

 		let html = "";

 		arr.forEach((c) => {

 			// TEXTFIELD
 			if (c.type === "textfield") {
 				let input = `
            <input
              type="text"
              id="${c.key || ""}"
              style="width:100%"
              ${getName(c)}
              ${getRequired(c)}
              ${getDisabled(c)}
              ${getReadonly(c)}
              ${getPlaceholder(c)}
              ${getValue(c)}
              ${getTabIndex(c)}
              ${getPattern(c)}
              ${getMinMax(c)}
              ${getTooltip(c)}
              ${getMask(c)}
              ${getAttributes(c)}
            />
          `;

 				input = wrapPrefixSuffix(c, input);
 				let content = applyLabelPosition(c, input);

 				html += `
            <div
              class="formio-component ${c.customClass || ""}"
              ${getHidden(c)}
              ${getStyle(c)}
              ${getConditional(c)}
              ${getLogic(c)}
              ${getTitle(c)}
            >
              ${content}
              ${getDescription(c)}
            </div>
          `;
 			}

 			// CONTENT
 			else if (c.type === "content") {
 				html += `
            <div
              ${getClass(c)}
              ${getHidden(c)}
              ${getStyle(c)}
              ${getConditional(c)}
              ${getLogic(c)}
              ${getTitle(c)}
              ${getAttributes(c)}
            >
              ${c.html || ""}
            </div>
          `;
 			}

 			// TEXTAREA
 			else if (c.type === "textarea") {
 				let input = `
            <textarea
              id="${c.key || ""}"
              style="width:100%;"
              ${getName(c)}
              ${getRequired(c)}
              ${getDisabled(c)}
              ${getReadonly(c)}
              ${getPlaceholder(c)}
              ${getTabIndex(c)}
              ${getPattern(c)}
              ${getMinMax(c)}
              ${getTooltip(c)}
              ${getAttributes(c)}
            >${c.defaultValue || ""}</textarea>
          `;

 				html += `
            <div
              ${getClass(c)}
              ${getHidden(c)}
              ${getStyle(c)}
              ${getConditional(c)}
              ${getLogic(c)}
              ${getTitle(c)}
            >
              ${applyLabelPosition(c, input)}
              ${getDescription(c)}
            </div>
          `;
 			}

 			// NUMBER
 			else if (c.type === "number") {

 				let input = `
            <input
              type="number"
              id="${c.key || ""}"
              ${getName(c)}
              ${getRequired(c)}
              ${getDisabled(c)}
              ${getReadonly(c)}
              ${getPlaceholder(c)}
              ${getValue(c)}
              ${getTabIndex(c)}
              ${getPattern(c)}
              ${getMinMax(c)}
              ${getTooltip(c)}
              ${getAttributes(c)}
            />
          `;

 				input = wrapPrefixSuffix(c, input);

 				let content = applyLabelPosition(c, input);

 				html += `
            <div
              ${getClass(c)}
              ${getHidden(c)}
              ${getStyle(c)}
              ${getConditional(c)}
              ${getLogic(c)}
              ${getTitle(c)}
            >
              ${content}
              ${getDescription(c)}
            </div>
          `;
 			}

 			// BUTTON
 			else if (c.type === "button") {

 				let theme = c.theme ? `btn-${c.theme}` : "btn-secondary";

 				let size =
 					c.size === "sm" ? "btn-sm" :
 					c.size === "lg" ? "btn-lg" : "";

 				let attrClass =
 					c.attributes && c.attributes.class ?
 					c.attributes.class :
 					"";

 				let cls =
 					`${theme} ${size} ${c.customClass || ""} ${attrClass}`;

 				html += `
    <button
      class="${cls}"
      ${getHidden(c)}
      ${getStyle(c)}
      ${getDisabled(c)}
      ${getAttributes(c)}
      type="button"
    >
      ${c.label || "Button"}
    </button>
  `;
 			}
 			// CHECKBOX
 			else if (c.type === "checkbox") {
 				let input = `
            <input
              type="checkbox"
              id="${c.key || ""}"
              ${getName(c)}
              ${getDisabled(c)}
              ${getReadonly(c)}
              ${getValue(c)}
              ${getAttributes(c)}
              ${getTooltip(c)}
              ${getChecked(c)}
            />
          `;

 				html += `
            <div
              ${getClass(c)}
              ${getHidden(c)}
              ${getStyle(c)}
              ${getConditional(c)}
              ${getLogic(c)}
              ${getTitle(c)}
            >
              <label>${input} ${c.label || ""}</label>
              ${getDescription(c)}
            </div>
          `;
 			}

 			// RADIO
 			else if (c.type === "radio") {

 				let input = "";

 				let inlineStyle = c.inline ? `style="display:inline-block;margin-right:10px;"` : "";

 				if (c.values) {

 					c.values.forEach((v) => {

 						input += `
                <label ${inlineStyle}>

                  <input
                    type="radio"
                    id="${c.key}"
                    name="${c.key}"
                    value="${v.value}"
                    ${getDisabled(c)}
                    ${getReadonly(c)}
                  >

                  ${v.label}

                </label>
              `;

 					});

 				}

 				// hideLabel handled here
 				let tempObj = Object.assign({}, c);

                tempObj.label = c.hideLabel ? "" : c.label;

                let content = applyLabelPosition(tempObj, input);

 				html += `
            <div
              ${getClass(c)}
              ${getHidden(c)}
              ${getStyle(c)}
              ${getConditional(c)}
              ${getLogic(c)}
              ${getTitle(c)}
            >

              ${content}

              ${getDescription(c)}

            </div>
          `;
 			}
 			// CONTAINER
 			// else if (c.type === "container") {

 			//   html += `
 			//     <div
 			//       ${getClass(c)}
 			//       ${getHidden(c)}
 			//       ${getStyle(c)}
 			//       ${getConditional(c)}
 			//       ${getLogic(c)}
 			//       ${getTitle(c)}
 			//       ${getAttributes(c)}
 			//     >

 			//       ${parseComponents(c.components || [])}

 			//     </div>
 			//   `;
 			// }
 			//         else if (c.type === "container") {

 			//   let prev = currentContainerClass;
 			//   currentContainerClass = c.customClass || "";

 			//   html += `
 			//     <div
 			//       ${getClass(c)}
 			//       ${getHidden(c)}
 			//       ${getStyle(c)}
 			//     >
 			//       ${parseComponents(c.components || [])}
 			//     </div>
 			//   `;

 			//   currentContainerClass = prev;
 			// }

 			// else if (c.type === "container") {

 			//   let prev = currentContainerClass;
 			//   currentContainerClass = c.customClass || "";

 			//   let hidden = getHidden(c);

 			//   if (hidden) {
 			//     html += `<div ${getClass(c)} ${hidden}></div>`;
 			//   } else {

 			//     html += `
 			//       <div
 			//         ${getClass(c)}
 			//         ${getStyle(c)}
 			//       >
 			//         ${parseComponents(c.components || [])}
 			//       </div>
 			//     `;

 			//   }

 			//   currentContainerClass = prev;
 			// }
 			else if (c.type === "container") {

 				let prev = currentContainerClass;
				let containerAttrClass =
					(c.attributes && c.attributes.class) ? c.attributes.class : "";
				currentContainerClass = `${c.customClass || ""} ${containerAttrClass}`.trim();

 				html += `
    <div
      ${getClass(c)}
      ${getHidden(c)}
      ${getStyle(c)}
    >
      ${parseComponents(c.components || [])}
    </div>
  `;

 				currentContainerClass = prev;
 			}

 			// // PANEL
 			// else if (c.type && c.type === "panel") {
 			//   let id = c.key || Math.random();
 			//   let collapsed = c.collapsed ? "none" : "block";

 			//   html += `
 			//     <div class="custom-panel">
 			//       <div class="card">
 			//         <div
 			//           class="card-header"
 			//           onclick="togglePanel('${id}')"
 			//           style="cursor:pointer;"
 			//         >
 			//           ${c.title || c.label || ""}
 			//         </div>
 			//         <div
 			//           class="card-body"
 			//           id="${id}"
 			//           style="display:${collapsed};"
 			//         >
 			//           ${parseComponents(c.components || [])}
 			//         </div>
 			//       </div>
 			//     </div>
 			//   `;
 			// }
 			// PANEL
 			else if (c.type && c.type === "panel") {

 				let id = c.key || Math.random();

 				let collapsed = c.collapsed ? "none" : "block";

 				let showIcon = c.collapsible ? true : false;

 				let icon =
 					showIcon ?
 					`<span
                  id="${id}_icon"
                  style="color:gray;margin-right:5px;font-weight:bold;"
                >
                  ${collapsed === "none" ? "+" : "-"}
                </span>` :
 					"";

 				html += `
            <div class="${c.customClass || ""}"
                  style="
                  border:1px solid #bfbfbf;
                  margin-bottom:8px;
                ">

              <div class="card">

                <div
                  class="card-header"
                  style="
                    background:#e6e6e6;
                    cursor:pointer;
                    user-select:none;
                  "
                  onclick="${
                    showIcon
                      ? `togglePanel('${id}','${id}_icon')`
                      : ""
                  }"
                  style="cursor:${showIcon ? "pointer" : "default"};"
                >

                  ${icon}

                  ${c.title || c.label || ""}

                </div>

                <div
                  class="card-body"
                  id="${id}"
                  style="display:${collapsed};"
                >

                  ${parseComponents(c.components || [])}

                </div>

              </div>

            </div>
          `;
 			}
 			// SELECT
 			else if (c.type === "select") {
 				html += `
            <div
              class="formio-component ${c.customClass || ""}"
              ${getHidden(c)}
              ${getStyle(c)}
            >
              ${getLabel(c)}
              <select id="${c.key || ""}">
          `;

 				let text = c.placeholder || "-- select --";
 				html += `<option value="">${text}</option>`;

 				if (c.data && c.data.values) {
 					c.data.values.forEach(v => {
 						html += `
                <option value="${v.value}">
                  ${v.label}
                </option>
              `;
 					});
 				}

 				html += `</select></div>`;
 			}

 			// HTML ELEMENT
 			else if (c.type === "htmlelement") {
 				let tag = c.tag || "div";
 				html += `
            <${tag} id="${c.key || ""}"
              ${getAttributes(c)}
              ${getClass(c)}
              ${getHidden(c)}
              ${getStyle(c)}
              >
              ${c.content || ""}
            </${tag}>
          `;
 			}

 			// FIELDSET
 			else if (c.type === "fieldset") {
 				html += `
            <fieldset>
              <legend>${c.label || ""}</legend>
              ${parseComponents(c.components || [])}
            </fieldset>
          `;
 			}

 			// TABLE

 			//         else if (c.type === "table") {

 			//   let cls = c.customClass || "";

 			//   html += `
 			//     <div class="${cls}">
 			//       <table
 			//         class="table table-bordered"
 			//         style="width:100%; border-collapse:collapse;">
 			//         <tbody>
 			//   `;

 			//   if (c.rows) {

 			//     c.rows.forEach(row => {

 			//       html += "<tr>";

 			//       row.forEach(cell => {

 			//         html += "<td>";

 			//         if (cell.components) {
 			//           html += parseComponents(cell.components);
 			//         }

 			//         html += "</td>";

 			//       });

 			//       html += "</tr>";

 			//     });

 			//   }

 			//   html += `
 			//         </tbody>
 			//       </table>
 			//     </div>
 			//   `;
 			// }

 			// TABLE
 			// TABLE
 			else if (c.type === "table") {

 				let cls = c.customClass || "";

 				let align = c.cellAlignment || "left";

 				html += `
                    <table
                    class="${cls}"
                    style="
                        width:100%;
                        border-collapse:collapse;
                        border:1px solid #bfbfbf;
                    "
                    >
                    <tbody>
                `;

 				if (c.rows) {

 					c.rows.forEach(row => {

 						html += "<tr>";

 						row.forEach(cell => {

 							html += `
                            <td
                                style="
                                text-align:${align};
                                vertical-align:top;
                                padding:4px;
                                border:1px solid #bfbfbf;
                                "
                            >
                            `;

 							if (cell.components) {
 								html += parseComponents(cell.components);
 							}

 							html += "</td>";

 						});

 						html += "</tr>";

 					});

 				}

 				html += `
      </tbody>
    </table>
  `;
 			}
 			// DATAGRID
 			else if (c.type === "datagrid") {

 				let gridId = c.key || ("grid_" + Math.random());

 				html += `
                    <div class="formio-component formio-component-datagrid ${c.customClass || ""}">

                        <div class="datagrid-table-wrapper">

                    <table
                    class="datagrid-table"
                    data-grid="${gridId}"
                    style="width:100%; table-layout:fixed;">
                            <thead>
                            <tr>
                    `;

 				// headers
 				(c.components || []).forEach(col => {
 					html += `<th>${col.label || ""}</th>`;
 				});

 				html += `<th style="width:40px;"></th>`;

 				html += `
          </tr>
        </thead>

        <tbody>
  `;

 				let rows = c.defaultValue || [{}];

 				rows.forEach((row, index) => {

 					html += `<tr>`;

 					(c.components || []).forEach(col => {

 						html += `<td style="overflow:hidden;">`;
 						// render real component
 						html += `<div style="width:100%;overflow:hidden;">`;
 						html += parseComponents([col]);
 						html += `</div>`;
 						html += `</td>`;
 					});

 					html += `
                        <td style="text-align:center;">
                            <button
                            type="button"
                            onclick="removeRow(this)"
                            ${index === 0 ? "disabled" : ""}
                            >
                            X
                            </button>
                        </td>
                    `;

 					html += `</tr>`;
 				});

 				html += `
        </tbody>

        <tfoot>
          <tr>
            <td colspan="${(c.components || []).length + 1}">
              <button type="button" onclick="addRow(this)">
                Add Section
              </button>
            </td>
          </tr>
        </tfoot>

      </table>

    </div>

  </div>
  `;
 			}
 			// TABS
 			else if (c.type === "tabs") {

 				let tabsId = c.key || Math.random();

 				html += `
          <div class="tab-container">

            <div class="tab-nav">
          `;

 				// buttons
 				c.components.forEach((tab, i) => {

 					html += `
                  <button
                    class="tab-btn ${i === 0 ? "active" : ""}"
                    onclick="showTab('${tabsId}', ${i})"
                    id="${tabsId}_btn_${i}"
                  >
                    ${tab.label || ""}
                  </button>
                `;

 				});

 				html += `
                </div>

                <div class="tab-content">
              `;


 				// panels
 				c.components.forEach((tab, i) => {

 					html += `
                  <div
                    class="tab-panel ${i === 0 ? "active" : ""}"
                    id="${tabsId}_tab_${i}"
                  >
                    ${parseComponents(tab.components || [])}
                  </div>
                `;

 				});

 				html += `
                </div>

              </div>
              `;
 			}
 			// SELECTBOXES
 			else if (c.type === "selectboxes") {

 				let inline =
 					c.inline === true ||
 					c.optionsLabelPosition === "right";

 				let dir = inline ? "inline-block" : "block";

 				html += `
              <div
                ${getClass(c)}
                ${getHidden(c)}
                ${getStyle(c)}
              >
            `;

 				if (!c.hideLabel && c.label) {

  let bold =
    c.customClass &&
    c.customClass.includes("labelBold")
      ? 'style="font-weight:bold"'
      : "";

  html += `<label ${bold}>${c.label}</label>`;
}

 				if (c.values) {

 					c.values.forEach(v => {

 						let id = `${c.key}_${v.value}`;

 						let checked =
 							c.defaultValue &&
 							c.defaultValue[v.value] ?
 							"checked" :
 							"";

 						html += `
                  <label for="${id}" style="display:${dir}; margin-right:10px;">
                    <input
                      type="checkbox"
                      id="${id}"
                      name="${c.key}"
                      value="${v.value}"
                      ${checked}
                    >
                    ${v.label}
                  </label>
                `;

 					});

 				}

 				html += `</div>`;
 			}

 			// // SIGNATURE
 			else if (c.type === "signature") {
 				html += `
            <canvas
              id="${c.key || ""}"
              style="border:1px solid #000;height:150px;width:100%"
            ></canvas>
          `;
 			}

 			// DATETIME
 			else if (c.type === "datetime") {

 				let input = `
    <input
      type="date"
      id="${c.key || ""}"
      ${getName(c)}
      ${getRequired(c)}
      ${getDisabled(c)}
      ${getReadonly(c)}
      ${getAttributes(c)}
    />
  `;

 				let content = applyLabelPosition(c, input);

 				html += `
    <div
      ${getClass(c)}
      ${getHidden(c)}
      ${getStyle(c)}
      ${getConditional(c)}
      ${getLogic(c)}
      ${getTitle(c)}
    >
      ${content}
      ${getDescription(c)}
    </div>
  `;
 			}
 			// COLUMNS

 			//  else if (c.columns) {
 			//     html += `<div style="display:flex;flex-wrap:wrap;width:100%;">`;
 			//       c.columns.forEach(col => {

 			//         let w = col.width ? col.width : 6; // formio uses 12 grid

 			//         let percent = (w / 12) * 100;

 			//         html += `
 			//           <div style="width:${percent}%;">
 			//             ${parseComponents(col.components || [])}
 			//           </div>
 			//         `;

 			//       });

 			//       html += `</div>`;
 			//     }
 			// else if (c.type === "columns" || c.columns) {

 			//   let cls = c.customClass || "";

 			//   let isGrid =
 			//     currentContainerClass.includes("bordered-grid-layout");

 			//   if (isGrid) {

 			//     html += `<div class="${cls}"><div class="row">`;

 			//     c.columns.forEach(col => {

 			//       let w = col.width || 12;

 			//       html += `
 			//         <div class="col-md-${w}">
 			//           ${parseComponents(col.components || [])}
 			//         </div>
 			//       `;

 			//     });

 			//     html += `</div></div>`;

 			//   }
 			// }
 			// else if (c.type === "columns" || c.columns) {

 			//   let cls = c.customClass || "";

 			//   let isGrid =
 			//     currentContainerClass &&
 			//     currentContainerClass.includes("bordered-grid-layout");


 			//   //  GRID MODE
 			//   if (isGrid) {

 			//     html += `<div class="${cls}"><div class="row">`;

 			//     (c.columns || []).forEach(col => {

 			//       let w = col.width || 12;

 			//       html += `
 			//         <div class="col-md-${w}">
 			//           ${parseComponents(col.components || [])}
 			//         </div>
 			//       `;

 			//     });

 			//     html += `</div></div>`;
 			//   }

 			//   // ✅ NORMAL MODE (THIS WAS MISSING)
 			//   else {

 			//     html += `<div style="display:flex;width:100%">`;

 			//     (c.columns || []).forEach(col => {

 			//       let w = col.width || 12;
 			//       let percent = (w / 12) * 100;

 			//       html += `
 			//         <div style="width:${percent}%">
 			//           ${parseComponents(col.components || [])}
 			//         </div>
 			//       `;

 			//     });

 			//     html += `</div>`;
 			//   }
 			// }
 			else if (c.type === "columns" || c.columns) {

 				let cls = c.customClass || "";
 				let hidden = getHidden(c);
				let isGrid = hasBorderedGridLayout(c, currentContainerClass);


 				if (isGrid) {

					html += `
      <div class="${cls}" ${hidden}>
        <div class="row" style="--bs-gutter-x:0; --bs-gutter-y:0; margin-left:0; margin-right:0;">
    `;

 					(c.columns || []).forEach(col => {

 						let w = col.width || 12;

 						html += `
        <div class="col-md-${w}" style="padding-left:50; padding-right:50; min-width:10px;">
          ${parseComponents(col.components || [])}
        </div>
      `;

 					});

					html += `</div></div>`;
 				} else {

 					html += `<div style="display:flex;flex-wrap:wrap;width:100%" ${hidden}>`;
 					(c.columns || []).forEach(col => {

 						let w = col.width || 12;
 						let percent = (w / 12) * 100;

 						html += `
        <div style="width:${percent}%">
          ${parseComponents(col.components || [])}
        </div>
      `;

 					});

 					html += `</div>`;
 				}
 			}


 			// GENERIC CONTAINER - if no type but has components, render as div
 			else if (!c.type && c.components) {
 				html += `
            <div>
              ${parseComponents(c.components)}
            </div>
          `;
 			}
 		});

 		return html;
 	}


 	//   return parseComponents(
 	// formJson.components
 	//   ? formJson.components
 	//   : [formJson]
 	//   return parseComponents(
 	//     formJson.components && !formJson.type
 	//       ? formJson.components
 	//       : [formJson]
 	// );

 	if (formJson.hidden) {

 		return `
    <div style="display:none">
      ${parseComponents(
				formJson.components
					? formJson.components
					: [formJson]
      )}
    </div>
  `;

 	}

 	return parseComponents(
		formJson.components ?
 		formJson.components :
 		[formJson]
 	);
 }

 //#endregion

 //#region HELPER FUNCTIONS
 function togglePanel(id) {
 	let el = document.getElementById(id);
 	el.style.display =
 		el.style.display === "none" ?
 		"block" :
 		"none";
 }

 function convert() {
 	let jsonText = document.getElementById("jsonInput").value;
 	let json = JSON.parse(jsonText);
	
 	// wrap if components not exists
 	if (!json.components && !json.type) {
 		json = {
 			components: [json],
 		};
 	}

 	let html = formioToHtml(json);

let formTitle = "";

function findTitle(arr) {

  if (!arr) return;

  arr.forEach(c => {

    if (c.type === "content" && c.html) {

      let match = c.html.match(/<(h1|h2|h3|h4|h5|h6|p)[^>]*>(.*?)<\/\1>/i);

      if (match) {
        formTitle = match[2].trim();
      }

    }

    if (c.components) {
      findTitle(c.components);
    }

  });

}

findTitle(json.components);

// -------- CENTER WRAPPER with attribute ----------
html = `
<div
  data-formTitle="${formTitle}"
  style="
  max-width:1140px;
  margin-left:auto;
  margin-right:auto;
  width:100%;
">
${html}
</div>
`;
 	html = html.replace(/^\s*[\r\n]/gm, "");

 	// // beautify
 	// html = html_beautify(html, {
 	// 	indent_size: 2,
 	// 	wrap_line_length: 80
 	// });

	//document.getElementById("populatingDataInput").value = html;
	document.getElementById("htmloutput").value = html;
	localStorage.setItem("generatedFormHtml", html);

	openJ2HPreviewDialog();
 }

	document.getElementById("populateData").addEventListener("click", function () {
		populateData();
	});

	// Handle checkbox toggle for textarea visibility
	document.getElementById("showHTML").addEventListener("change", function() {
		const populatingSection = document.getElementById("populatingSection");
		const htmlSection = document.getElementById("htmlSection");
		
		if (this.checked) {
			populatingSection.classList.remove("visible");
			htmlSection.classList.add("visible");
		} else {
			populatingSection.classList.add("visible");
			htmlSection.classList.remove("visible");
		}
	});
 //#endregion


// #region POPULATING DATA ON THE FORM
function populateData() {
	const dataText = document.getElementById("populatingDataInput").value;

	if (!dataText.trim()) {
		alert("Please enter JSON in Data to Populate.");
		return;
	}

	let data;
	try {
		data = JSON.parse(dataText);
	} catch (e) {
		alert("Invalid JSON in Data to Populate.");
		return;
	}

	localStorage.setItem("generatedPopulateData", JSON.stringify(data));
	openJ2HPreviewDialog("populate");
}
//#endregion

// #region J2H PREVIEW DIALOG
function openJ2HPreviewDialog(mode) {
	var $dialog = document.getElementById("J2H_PreviewDialog");
	var frame = document.getElementById("j2hPreviewFrame");
	var queryKey = mode === "populate" ? "populate" : "preview";

	var previewUrl = "html/Form.html?" + queryKey + "=" + Date.now();
	frame.src = previewUrl;

	$dialog.style.display = "flex";
	document.body.style.overflow = "hidden";
}

function closeJ2HPreviewDialog() {
	var $dialog = document.getElementById("J2H_PreviewDialog");
	var frame = document.getElementById("j2hPreviewFrame");

	$dialog.style.display = "none";
	frame.src = "";
	document.body.style.overflow = "";
}

function handleJ2HOverlayClick(event) {
	if (event.target === document.getElementById("J2H_PreviewDialog")) {
		closeJ2HPreviewDialog();
	}
}
//#endregion
