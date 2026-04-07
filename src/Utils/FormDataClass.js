export class FormDataClass {
    constructor(fields) {
        this.fields = fields;
    }

    setFieldData(fieldName, value) {
        if (this.fields.hasOwnProperty(fieldName)) {
            this.fields[fieldName] = value;
        }
    }

    getFieldValue(fieldName) {
        return this.fields[fieldName];
    }

    getFormData() {
        return { ...this.fields };
    }

    resetForm() {
        for (let key in this.fields) {
            this.fields[key] = "";
        }
    }
}
