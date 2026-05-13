function extractMainContainer(jsonFile) {
    const reader = new FileReader();

    reader.onload = function (e) {
        try {
            let jsonText = e.target.result;
            let data = JSON.parse(jsonText);

            let formKey = Object.keys(data.forms || {})[0];

            let components =
                data.forms?.[formKey]?.components;

            if (!components || !components.length) {
                alert("Components not found in uploaded JSON.");
                return;
            }

            let formMainContainer = components.find(function (c) {
                return c.label === "Form Main Container";
            });

            if (!formMainContainer) {
                alert("Form Main Container not found in uploaded JSON.");
                return;
            }

            let cleanedJson = formMainContainer;

            document.getElementById("jsonInput").value =
                JSON.stringify(cleanedJson, null, 2);
        } catch (error) {
            alert("Upload JSON file only.");
        }
    };

    reader.onerror = function () {
        alert("Unable to read uploaded file.");
    };

    reader.readAsText(jsonFile);
}

document.getElementById("jsonFile")
    .addEventListener("change", function (e) {
        let file = e.target.files[0];
        let fileNameLabel = document.getElementById("jsonFileName");

        if (!file) {
            fileNameLabel.textContent = "Upload your JSON";
            return;
        }

        fileNameLabel.textContent = file.name;

        if (!file.name.toLowerCase().endsWith(".json")) {
            alert("Upload JSON file only.");
            e.target.value = "";
            fileNameLabel.textContent = "Upload your JSON";
            return;
        }

        extractMainContainer(file);
    });
