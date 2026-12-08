import type { Field } from "@/lib/api-docs";

function Row({ field, showRequired }: { field: Field; showRequired: boolean }) {
  return (
    <li>
      <p className="d-field-head">
        <code>{field.name}</code>
        <span className="d-field-type">{field.type}</span>
        {showRequired && field.required && <span className="d-field-req">required</span>}
      </p>
      {field.help && <p className="d-field-help">{field.help}</p>}
      {field.limits && <p className="d-field-limits">{field.limits}</p>}
      {field.children && (
        <details>
          <summary>Fields of {field.name}</summary>
          <Fields fields={field.children} showRequired={showRequired} />
        </details>
      )}
    </li>
  );
}

/** A schema's fields. `showRequired` is for what the caller sends, not for what comes back. */
export function Fields({ fields, showRequired = true }: { fields: Field[]; showRequired?: boolean }) {
  return (
    <ul className="d-fields">
      {fields.map((f) => <Row key={f.name} field={f} showRequired={showRequired} />)}
    </ul>
  );
}
