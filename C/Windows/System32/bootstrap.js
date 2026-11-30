// Extracted from the original Windows 10X page.
function windowLoad() {
            OOBECompletedCheck();
            OOBESetUsername();
            setWall();
            accentColorLd();
            loadLauncherSize();
            setTBSize();
            autoHideSave();
            autoHideToggle();
            getSettingsPinnedState();
            getCalcPinnedState();
        }

Object.assign(window, {windowLoad});
