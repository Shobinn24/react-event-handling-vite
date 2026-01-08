// PasswordInput Component - Tracks user typing

function PasswordInput() {
  /**
   * Handles changes to the password input field
   * Logs a message when user is typing
   */
  function handleChange() {
    console.log("Entering password...");
  }

  return (
    <>
      <label htmlFor="password">Password: </label>
      <input 
        type="password" 
        id="password"
        onChange={handleChange}
        placeholder="Enter your password"
      />
    </>
  );
}

export default PasswordInput;