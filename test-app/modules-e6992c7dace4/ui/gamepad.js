function getGamepad(){if(!navigator.getGamepads)return null;const pads=navigator.getGamepads();for(const pad of pads){if(pad&&pad.connected)return pad}return null}export{getGamepad};
