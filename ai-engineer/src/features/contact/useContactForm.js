import { useState } from "react";
import { FORM_STATUS } from "@/constants/enums";
import { EMPTY_CONTACT_VALUES, submitNetlifyForm, validateContact } from "@/features/contact/contactForm";

export default function useContactForm(formName, submit = submitNetlifyForm) {
  const [values, setValues] = useState(EMPTY_CONTACT_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(FORM_STATUS.IDLE);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  /** Resolves to the validation errors (empty when the form was sent or a send was attempted). */
  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return nextErrors;

    setStatus(FORM_STATUS.SUBMITTING);
    try {
      await submit(formName, values);
      setValues(EMPTY_CONTACT_VALUES);
      setStatus(FORM_STATUS.SUCCESS);
    } catch {
      setStatus(FORM_STATUS.ERROR);
    }
    return {};
  };

  return { values, errors, status, handleChange, handleSubmit };
}
