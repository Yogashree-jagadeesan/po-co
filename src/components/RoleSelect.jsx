const ROLES = [
  "Super Admin",
  "Principal",
  "HOD / Head of Department",
  "Faculty / Course Instructor",
  "IQAC Coordinator",
  "Accreditation / NBA Coordinator",
  "Exam Cell",
  "Department Coordinator",
  "Student",
  "Management / Academic Administrator",
];

export default function RoleSelect({ value, onChange, error }) {
  return (
    <div className="mb-3 text-start">
      <label htmlFor="role" className="field-label">
        Role
      </label>
      <div className="input-icon-group">
        <span className="input-icon">
          <i className="bi bi-person-video3" />
        </span>
        <select
          id="role"
          className={`form-select custom-input ${error ? "is-invalid" : ""}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="" disabled>
            Select your role
          </option>
          {ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}
