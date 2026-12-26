// display:block
// display:none

const global_settings = document.getElementById("Global_Settings");
const per_skin_settings = document.getElementById("Per_Skin_Settings");
const global_settings_button = document.getElementById("Global_Settings_Button");
const per_skin_settings_button = document.getElementById("Per_Skin_Settings_Button");

function setSettingsPage(global) {
    console.log("Changing settings page to global?",global);
    if (global) {
        global_settings.style.display = "block";
        per_skin_settings.style.display = "none";
        global_settings_button.className="navbar navbar_selected";
        per_skin_settings_button.className="navbar";
    } else {
        global_settings.style.display = "none";
        per_skin_settings.style.display = "block";
        global_settings_button.className="navbar";
        per_skin_settings_button.className="navbar navbar_selected";
    }
}

setSettingsPage(false);

global_settings_button.addEventListener("click", () => {
    setSettingsPage(true);
    console.log("Clicked Global Settings");
});
per_skin_settings_button.addEventListener("click", () => {
    setSettingsPage(false);
    console.log("Clicked Per Skin Settings");
});