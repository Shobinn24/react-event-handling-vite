// SubmitButton Component - Tracks mouse movements

function SubmitButton() {
  /**
   * Handles mouse entering the button area
   * Logs when mouse hovers over the button
   */
  function handleEnter() {
    console.log("Mouse Entering");
  }

  /**
   * Handles mouse leaving the button area
   * Logs when mouse exits the button
   */
  function handleLeave() {
    console.log("Mouse Exiting");
  }

  return (
    <>
      <button 
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        Submit Password
      </button>
    </>
  );
}

export default SubmitButton;