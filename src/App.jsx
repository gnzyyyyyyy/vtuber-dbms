import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SideBar from "./front-end/components/sidebar/sidebar";

import Title from "./front-end/components/talents/title/title";
import BodyTalent from "./front-end/components/talents/body/BodyTalent";

import TitleStaff from "./front-end/components/manager_staffs/title/titleStaff";
import BodyStaff from "./front-end/components/manager_staffs/body/BodyStaff";

import TitleStream from "./front-end/components/streams/title/titleStream";
import BodyStream from "./front-end/components/streams/body/BodyStream";

import TitleEvent from "./front-end/components/events/title/TitleEvent";
import BodyEvent from "./front-end/components/events/body/BodyEvent";

import TitleTalentEvent from "./front-end/components/talent_event/title/TitleTalentEvent";
import BodyTalentEvent from "./front-end/components/talent_event/body/BodyTalentEvent";

import "./App.css";

function App() {
  return (
    <Router>
    <div className="app-container">
      <SideBar />
      <div className="main-content">
          <Routes>
            <Route
              path="/talents"
              element={
                <>
                  <Title />
                  <BodyTalent />
                </>
              }
            />

            <Route
              path="/staffs"
              element={
                <>
                  <TitleStaff />
                  <BodyStaff />
                </>
              }
            />    

            <Route
              path="/streams"
              element={
                <>
                  <TitleStream />
                  <BodyStream />
                </>
              }
            />

            <Route
              path="/events"
              element={
                <>
                  <TitleEvent />
                  <BodyEvent />
                </>
              }
            />

            <Route
              path="/talent_events"
              element={
                <>
                  <TitleTalentEvent />
                  <BodyTalentEvent />
                </>
              }
            />
            
              
          </Routes>
      </div>
    </div>
    </Router>
  );
}

export default App;

