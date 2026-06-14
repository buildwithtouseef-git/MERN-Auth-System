function Form(props) {
  return (
    <form onSubmit={props.handlesubmit} className="form">

      <div className="row">
        <div>
          <input
            value={props.firstname}
            onChange={(e) => props.setFirstName(e.target.value)}
            placeholder="First name"
          />
          {props.errors?.firstname && (
            <p className="field-error">
              {props.errors.firstname}
            </p>
          )}
        </div>

        <div>
          <input
            value={props.lastname}
            onChange={(e) => props.setLastName(e.target.value)}
            placeholder="Last name"
          />
          {props.errors?.lastname && (
            <p className="field-error">
              {props.errors.lastname}
            </p>
          )}
        </div>
      </div>

      <input
        value={props.username}
        onChange={(e) => props.setUserName(e.target.value)}
        placeholder="Username (optional)"
      />

      <input
        type="email"
        value={props.email}
        onChange={(e) => props.setEmail(e.target.value)}
        placeholder="Email address"
      />
      {props.errors?.email && (
        <p className="field-error">
          {props.errors.email}
        </p>
      )}

      <input
        type="tel"
        value={props.phonenumber}
        onChange={(e) => props.setPhoneNumber(e.target.value)}
        placeholder="Phone (optional)"
      />

      <div className="row">
        <div>
          <input
            type="password"
            value={props.password}
            onChange={(e) => props.setPassword(e.target.value)}
            placeholder="Password"
          />
          {props.errors?.password && (
            <p className="field-error">
              {props.errors.password}
            </p>
          )}
        </div>

        <div>
          <input
            type="password"
            value={props.confirmedpassword}
            onChange={(e) => props.setConfirmedPassword(e.target.value)}
            placeholder="Confirm password"
          />
          {props.errors?.confirmedpassword && (
            <p className="field-error">
              {props.errors.confirmedpassword}
            </p>
          )}
        </div>
      </div>

      <button disabled={props.loading}>
        {props.loading ? "Creating..." : "Sign Up"}
      </button>

    </form>
  );
}

export default Form;