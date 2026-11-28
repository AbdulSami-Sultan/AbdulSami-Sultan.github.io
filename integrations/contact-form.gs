// Deploy as a web app running as the owner of the portfolio Google Form.
const FORM_ID = "1aOl8tRS209dnxvF22XPUIgOEVQ-UwUE1miXFeBCo5FU";
const QUESTIONS = [
    { key: "name", title: "Your name", max: 100 },
    { key: "email", title: "Your email address", max: 254 },
    { key: "subject", title: "Subject", max: 160 },
    { key: "message", title: "Your message", max: 4000 },
];

function doPost(event) {
    const params = event.parameter;
    const values = QUESTIONS.map(({ key }) => (params[key] || "").trim());

    if (params.website || values.some((value, index) => !value || value.length > QUESTIONS[index].max)
        || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[1])) {
        return jsonResponse(false);
    }

    try {
        const form = FormApp.openById(FORM_ID);
        if (!form.isAcceptingResponses()) return jsonResponse(false);

        const items = form.getItems();
        const response = form.createResponse();
        QUESTIONS.forEach(({ key, title }, index) => {
            const item = items.find((question) => question.getTitle() === title);
            const field = key === "message" ? item.asParagraphTextItem() : item.asTextItem();
            response.withItemResponse(field.createResponse(values[index]));
        });
        response.submit();
        return jsonResponse(true);
    } catch (error) {
        console.error("Could not save a portfolio contact response.");
        return jsonResponse(false);
    }
}

function jsonResponse(ok) {
    return ContentService.createTextOutput(JSON.stringify({ ok }))
        .setMimeType(ContentService.MimeType.JSON);
}
