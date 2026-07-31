// ========================================
// SafePath - GPS Engine
// ========================================

// ---------- DOM Elements ----------

const gpsMarker =
document.querySelector("#gpsMarker");

const batteryPercent =
document.querySelector("#batteryPercent");

const lastUpdate =
document.querySelector("#lastUpdate");

const currentLocation =
document.querySelector("#currentLocation");

const currentSpeed =
document.querySelector("#currentSpeed");

const distanceLeft =
document.querySelector("#distanceLeft");

const etaTime =
document.querySelector("#etaTime");

const routeStatus =
document.querySelector("#routeStatus");

const liveLocation =
document.querySelector("#liveLocation");


// ========================================
// GPS Route Data
// ========================================



/*
========================================
SafePath GPS Tracking System
Version : 1.0
Module  : GPS Engine
Author  : Asrafuj Jaman Saimon
========================================
*/

"use strict";

/*======================================
        GPS DATA
======================================*/

const gpsData = [

    {
        location:"Home",
        battery:100,
        speed:0,
        distance:4.2,
        eta:"15 min",
        status:"Safe",
        latitude:22.120,
        longitude:91.980
    },

    {
        location:"Banshkhali",
        battery:99,
        speed:18,
        distance:3.5,
        eta:"12 min",
        status:"Safe",
        latitude:22.135,
        longitude:91.992
    },

    {
        location:"Gandamara",
        battery:98,
        speed:22,
        distance:2.6,
        eta:"8 min",
        status:"Safe",
        latitude:22.160,
        longitude:92.010
    },

    {
        location:"Baharchhara",
        battery:97,
        speed:15,
        distance:1.1,
        eta:"4 min",
        status:"Safe",
        latitude:22.185,
        longitude:92.040
    },

    {
        location:"School",
        battery:96,
        speed:0,
        distance:0,
        eta:"Arrived",
        status:"Reached",
        latitude:22.200,
        longitude:92.060
    }

];

/*======================================
        MARKER PATH
======================================*/

const markerPath = [

    {x:15,y:58},

    {x:30,y:52},

    {x:45,y:47},

    {x:63,y:39},

    {x:88,y:28}

];

/*======================================
        GPS STATE
======================================*/

let gpsIndex = 0;
// ========================================
// Update GPS UI
// ========================================

function updateGPSUI(){

    const current = gpsData[gpsIndex];

    // Battery
    batteryPercent.textContent =
    current.battery + "%";

    // Live Location
    liveLocation.textContent =
    current.location;

    currentLocation.textContent =
    current.location;

    // Speed
    currentSpeed.textContent =
    current.speed + " km/h";

    // Distance
    distanceLeft.textContent =
    current.distance + " km";

    // ETA
    etaTime.textContent =
    current.eta;

    // Last Update
    lastUpdate.textContent =
    "Just Now";

    // Route Status

    if(current.safeRoute){

        routeStatus.innerHTML =
        "🟢 On Safe Route";

    }

    else{

        routeStatus.innerHTML =
        "🔴 Route Deviation";

    }

}

// ========================================
// Move GPS Marker
// ========================================

function moveMarker(){

    gpsMarker.style.left =
    markerPath[gpsIndex].x + "%";

    gpsMarker.style.top =
    markerPath[gpsIndex].y + "%";

}


// ========================================
// Next GPS Location
// ========================================

function nextLocation(){

    gpsIndex++;

    if(gpsIndex >= gpsData.length){

        gpsIndex = 0;

    }

}


// ========================================
// Update GPS
// ========================================

function updateGPS(){

    updateBattery();

    updateSpeed();

    updateETA();

    updateRouteStatus();

    updateGPSUI();

    moveMarker();

    nextLocation();

}

// ========================================
// Start GPS Engine
// ========================================

function startGPS(){

    updateGPS();

    setInterval(updateGPS,5000);

}


// ========================================
// Auto Start
// ========================================

document.addEventListener("DOMContentLoaded",function(){

    startGPS();

});
// ========================================
// Smart GPS Simulation Engine
// ========================================

// Battery Simulation
function updateBattery(){

    const current = gpsData[gpsIndex];

    if(current.battery > 10){

        current.battery--;

    }

}

// Speed Simulation
function updateSpeed(){

    const current = gpsData[gpsIndex];

    if(current.location === "School"){

        current.speed = 0;

        return;

    }

    current.speed = Math.floor(Math.random() * 16) + 15;
    // Random Speed: 15 - 30 km/h

}

// ETA Simulation
function updateETA(){

    const current = gpsData[gpsIndex];

    if(current.location === "School"){

        current.eta = "Arrived";

        return;

    }

    let minute = parseInt(current.eta);

    if(!isNaN(minute) && minute > 1){

        current.eta = (minute - 1) + " min";

    }

}

// Route Status Simulation
function updateRouteStatus(){

    const current = gpsData[gpsIndex];

    if(current.location === "School"){

        current.safeRoute = true;

    }

}