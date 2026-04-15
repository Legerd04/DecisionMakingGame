/************* 
 * Game *
 *************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.1.1.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'Game';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([(- 1.0), 1.0, (- 1.0)]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(WelcomeRoutineBegin());
flowScheduler.add(WelcomeRoutineEachFrame());
flowScheduler.add(WelcomeRoutineEnd());
flowScheduler.add(InstructionsRoutineBegin());
flowScheduler.add(InstructionsRoutineEachFrame());
flowScheduler.add(InstructionsRoutineEnd());
const trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trialsLoopBegin(trialsLoopScheduler));
flowScheduler.add(trialsLoopScheduler);
flowScheduler.add(trialsLoopEnd);


flowScheduler.add(EndRoutineBegin());
flowScheduler.add(EndRoutineEachFrame());
flowScheduler.add(EndRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'CrashSound.mp3', 'path': 'CrashSound.mp3'},
    {'name': 'Cheer.mp3', 'path': 'Cheer.mp3'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);

async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.1.1';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}

async function experimentInit() {
  // Initialize components for Routine "Welcome"
  WelcomeClock = new util.Clock();
  Playmouse = new core.Mouse({
    win: psychoJS.window,
  });
  Playmouse.mouseClock = new util.Clock();
  polygon = new visual.Polygon({
    win: psychoJS.window, name: 'polygon', units : 'norm', 
    edges: 100, size:[0.8, 0.5],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([(- 1.0), (- 1.0), (- 1.0)]), 
    fillColor: new util.Color([(- 1.0), (- 1.0), (- 1.0)]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -1, 
    interpolate: true, 
  });
  
  Play = new visual.TextStim({
    win: psychoJS.window,
    name: 'Play',
    text: 'Play Game!',
    font: 'Arial',
    units: 'norm', 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1.0, 1.0, 1.0]),  opacity: undefined,
    depth: -2.0 
  });
  
  // Initialize components for Routine "Instructions"
  InstructionsClock = new util.Clock();
  rect = new visual.Rect ({
    win: psychoJS.window, name: 'rect', units : 'norm', 
    width: [1, 1][0], height: [1, 1][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([(- 1.0), (- 1.0), (- 1.0)]), 
    fillColor: new util.Color([(- 1.0), (- 1.0), (- 1.0)]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: 'Instructions: \nBlue Indicator = Right turn by pc car\nRed Indicator = Left turn by pc car\nGreen Indicator = Straight by pc car\n\nAvoid crashing by taking the opposite turn    ( a = left, d = right)\nPress SPACE to begin',
    font: 'Arial',
    units: 'norm', 
    pos: [0, 0], draggable: false, height: 0.09,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  ins_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "Simulation"
  SimulationClock = new util.Clock();
  // Run 'Begin Experiment' code from ScrCde
  num = 0;
  fb = "";
  
  ScrTxt = new visual.TextStim({
    win: psychoJS.window,
    name: 'ScrTxt',
    text: '',
    font: 'Arial',
    units: 'norm', 
    pos: [(- 0.52), 0.5], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([(- 1.0), (- 1.0), (- 1.0)]),  opacity: undefined,
    depth: -3.0 
  });
  
  RoadH = new visual.Rect ({
    win: psychoJS.window, name: 'RoadH', units : 'norm', 
    width: [2, 0.5][0], height: [2, 0.5][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 2.0, 
    lineColor: new util.Color([(- 1.0), (- 1.0), (- 1.0)]), 
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -4, 
    interpolate: true, 
  });
  
  RoadV = new visual.Rect ({
    win: psychoJS.window, name: 'RoadV', units : 'norm', 
    width: [0.5, 2][0], height: [0.5, 2][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([0.0, 0.0, 0.0]), 
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -5, 
    interpolate: true, 
  });
  
  PCcar = new visual.Polygon({
    win: psychoJS.window, name: 'PCcar', units : 'norm', 
    edges: 100, size:[0.2, 0.2],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([(- 1.0), (- 1.0), (- 1.0)]), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -6, 
    interpolate: true, 
  });
  
  Usercar = new visual.Polygon({
    win: psychoJS.window, name: 'Usercar', units : 'norm', 
    edges: 100, size:[0.2, 0.2],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([(- 1.0), (- 1.0), (- 1.0)]), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -7, 
    interpolate: true, 
  });
  
  Indicator = new visual.Polygon({
    win: psychoJS.window, name: 'Indicator', units : 'norm', 
    edges: 100, size:[0.09, 0.09],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -8, 
    interpolate: true, 
  });
  
  UserChoice = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  WrekPCcar = new visual.Polygon({
    win: psychoJS.window, name: 'WrekPCcar', units : 'norm', 
    edges: 100, size:[0.2, 0.2],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([(- 1.0), (- 1.0), (- 1.0)]), 
    fillColor: new util.Color([0.0039, (- 1.0), (- 1.0)]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -10, 
    interpolate: true, 
  });
  
  WrekUsercar = new visual.Polygon({
    win: psychoJS.window, name: 'WrekUsercar', units : 'norm', 
    edges: 100, size:[0.2, 0.2],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([(- 1.0), (- 1.0), (- 1.0)]), 
    fillColor: new util.Color([0.0039, (- 1.0), (- 1.0)]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -11, 
    interpolate: true, 
  });
  
  crashtext = new visual.TextStim({
    win: psychoJS.window,
    name: 'crashtext',
    text: 'Crashh!',
    font: 'Arial',
    units: 'norm', 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1.0, (- 0.9686), (- 1.0)]),  opacity: undefined,
    depth: -12.0 
  });
  
  Overtxt = new visual.TextStim({
    win: psychoJS.window,
    name: 'Overtxt',
    text: 'Game Over! \nPress SPACE to play again or Q to quit.',
    font: 'Arial',
    units: 'norm', 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -13.0 
  });
  
  Nicetxt = new visual.TextStim({
    win: psychoJS.window,
    name: 'Nicetxt',
    text: 'Good job! \nPress SPACE to play again or Q to quit.',
    font: 'Arial',
    units: 'norm', 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1.0, 1.0, 1.0]),  opacity: undefined,
    depth: -14.0 
  });
  
  Replaybtn = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  Replaybtn_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  Replaybtn_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  Replaybtn_4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  CrashSound = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  CrashSound.setVolume(1.0);
  CrashSound.isPlaying = false;
  CrashSound.isFinished = false;
  Cheer = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: 2,
      });
  Cheer.setVolume(1.0);
  Cheer.isPlaying = false;
  Cheer.isFinished = false;
  // Initialize components for Routine "End"
  EndClock = new util.Clock();
  Thanks = new visual.TextStim({
    win: psychoJS.window,
    name: 'Thanks',
    text: 'Thanks for playing!',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([(- 1.0), (- 1.0), (- 1.0)]),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}

function WelcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Welcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    WelcomeClock.reset();
    routineTimer.reset();
    WelcomeMaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the Playmouse
    // current position of the mouse:
    Playmouse.x = [];
    Playmouse.y = [];
    Playmouse.leftButton = [];
    Playmouse.midButton = [];
    Playmouse.rightButton = [];
    Playmouse.time = [];
    Playmouse.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Welcome.started', globalClock.getTime());
    WelcomeMaxDuration = null
    // keep track of which components have finished
    WelcomeComponents = [];
    WelcomeComponents.push(Playmouse);
    WelcomeComponents.push(polygon);
    WelcomeComponents.push(Play);
    
    for (const thisComponent of WelcomeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function WelcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Welcome' ---
    // get current time
    t = WelcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // *Playmouse* updates
    if (t >= 0.0 && Playmouse.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Playmouse.tStart = t;  // (not accounting for frame time here)
      Playmouse.frameNStart = frameN;  // exact frame index
      
      Playmouse.status = PsychoJS.Status.STARTED;
      Playmouse.mouseClock.reset();
      prevButtonState = Playmouse.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if Playmouse is active this frame...
    if (Playmouse.status === PsychoJS.Status.STARTED) {
      _mouseButtons = Playmouse.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          Playmouse.clickableObjects = eval(Play)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(Playmouse.clickableObjects)) {
              Playmouse.clickableObjects = [Playmouse.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of Playmouse.clickableObjects) {
              if (obj.contains(Playmouse)) {
                  gotValidClick = true;
                  Playmouse.clicked_name.push(obj.name);
              }
          }
          if (!gotValidClick) {
              Playmouse.clicked_name.push(null);
          }
          _mouseXYs = Playmouse.getPos();
          Playmouse.x.push(_mouseXYs[0]);
          Playmouse.y.push(_mouseXYs[1]);
          Playmouse.leftButton.push(_mouseButtons[0]);
          Playmouse.midButton.push(_mouseButtons[1]);
          Playmouse.rightButton.push(_mouseButtons[2]);
          Playmouse.time.push(Playmouse.mouseClock.getTime());
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *polygon* updates
    if (t >= 0.0 && polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      polygon.tStart = t;  // (not accounting for frame time here)
      polygon.frameNStart = frameN;  // exact frame index
      
      polygon.setAutoDraw(true);
    }
    
    
    // if polygon is active this frame...
    if (polygon.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Play* updates
    if (t >= 0.0 && Play.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Play.tStart = t;  // (not accounting for frame time here)
      Play.frameNStart = frameN;  // exact frame index
      
      Play.setAutoDraw(true);
    }
    
    
    // if Play is active this frame...
    if (Play.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of WelcomeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}

function WelcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Welcome' ---
    for (const thisComponent of WelcomeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Welcome.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('Playmouse.x', Playmouse.x);
    psychoJS.experiment.addData('Playmouse.y', Playmouse.y);
    psychoJS.experiment.addData('Playmouse.leftButton', Playmouse.leftButton);
    psychoJS.experiment.addData('Playmouse.midButton', Playmouse.midButton);
    psychoJS.experiment.addData('Playmouse.rightButton', Playmouse.rightButton);
    psychoJS.experiment.addData('Playmouse.time', Playmouse.time);
    psychoJS.experiment.addData('Playmouse.clicked_name', Playmouse.clicked_name);
    
    // the Routine "Welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}

function InstructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    InstructionsClock.reset();
    routineTimer.reset();
    InstructionsMaxDurationReached = false;
    // update component parameters for each repeat
    ins_resp.keys = undefined;
    ins_resp.rt = undefined;
    _ins_resp_allKeys = [];
    psychoJS.experiment.addData('Instructions.started', globalClock.getTime());
    InstructionsMaxDuration = null
    // keep track of which components have finished
    InstructionsComponents = [];
    InstructionsComponents.push(rect);
    InstructionsComponents.push(text);
    InstructionsComponents.push(ins_resp);
    
    for (const thisComponent of InstructionsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function InstructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Instructions' ---
    // get current time
    t = InstructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *rect* updates
    if (t >= 0.0 && rect.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rect.tStart = t;  // (not accounting for frame time here)
      rect.frameNStart = frameN;  // exact frame index
      
      rect.setAutoDraw(true);
    }
    
    
    // if rect is active this frame...
    if (rect.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text* updates
    if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text.tStart = t;  // (not accounting for frame time here)
      text.frameNStart = frameN;  // exact frame index
      
      text.setAutoDraw(true);
    }
    
    
    // if text is active this frame...
    if (text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *ins_resp* updates
    if (t >= 0.0 && ins_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      ins_resp.tStart = t;  // (not accounting for frame time here)
      ins_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { ins_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { ins_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { ins_resp.clearEvents(); });
    }
    
    // if ins_resp is active this frame...
    if (ins_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = ins_resp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _ins_resp_allKeys = _ins_resp_allKeys.concat(theseKeys);
      if (_ins_resp_allKeys.length > 0) {
        ins_resp.keys = _ins_resp_allKeys[_ins_resp_allKeys.length - 1].name;  // just the last key pressed
        ins_resp.rt = _ins_resp_allKeys[_ins_resp_allKeys.length - 1].rt;
        ins_resp.duration = _ins_resp_allKeys[_ins_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of InstructionsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}

function InstructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Instructions' ---
    for (const thisComponent of InstructionsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Instructions.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(ins_resp.corr, level);
    }
    psychoJS.experiment.addData('ins_resp.keys', ins_resp.keys);
    if (typeof ins_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('ins_resp.rt', ins_resp.rt);
        psychoJS.experiment.addData('ins_resp.duration', ins_resp.duration);
        routineTimer.reset();
        }
    
    ins_resp.stop();
    // the Routine "Instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}

function trialsLoopBegin(trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 15, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'trials'
    });
    psychoJS.experiment.addLoop(trials); // add the loop to the experiment
    currentLoop = trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial of trials) {
      snapshot = trials.getSnapshot();
      trialsLoopScheduler.add(importConditions(snapshot));
      trialsLoopScheduler.add(SimulationRoutineBegin(snapshot));
      trialsLoopScheduler.add(SimulationRoutineEachFrame());
      trialsLoopScheduler.add(SimulationRoutineEnd(snapshot));
      trialsLoopScheduler.add(trialsLoopEndIteration(trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}

async function trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function SimulationRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Simulation' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    SimulationClock.reset();
    routineTimer.reset();
    SimulationMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from Buttons
    import * as random from 'random';
    PCturn = Math.random.choice(["left", "right", "down"]);
    if ((PCturn === "left")) {
        PCcolor = "red";
    } else {
        if ((PCturn === "right")) {
            PCcolor = "blue";
        } else {
            PCcolor = "green";
        }
    }
    
    // Run 'Begin Routine' code from Position_Speed
    PCcary = 0.9;
    Usercary = (- 0.9);
    PCcarx = 0.12;
    UserCarx = (- 0.12);
    crash = false;
    nice = false;
    
    ScrTxt.setText(fb);
    UserChoice.keys = undefined;
    UserChoice.rt = undefined;
    _UserChoice_allKeys = [];
    Replaybtn.keys = undefined;
    Replaybtn.rt = undefined;
    _Replaybtn_allKeys = [];
    Replaybtn_2.keys = undefined;
    Replaybtn_2.rt = undefined;
    _Replaybtn_2_allKeys = [];
    Replaybtn_3.keys = undefined;
    Replaybtn_3.rt = undefined;
    _Replaybtn_3_allKeys = [];
    Replaybtn_4.keys = undefined;
    Replaybtn_4.rt = undefined;
    _Replaybtn_4_allKeys = [];
    CrashSound.isFinished = false;
    CrashSound.setValue('CrashSound.mp3');
    CrashSound.setVolume(1.0);
    Cheer.isFinished = false;
    Cheer.setValue('Cheer.mp3');
    Cheer.secs=2;
    Cheer.setVolume(1.0);
    psychoJS.experiment.addData('Simulation.started', globalClock.getTime());
    SimulationMaxDuration = null
    // keep track of which components have finished
    SimulationComponents = [];
    SimulationComponents.push(ScrTxt);
    SimulationComponents.push(RoadH);
    SimulationComponents.push(RoadV);
    SimulationComponents.push(PCcar);
    SimulationComponents.push(Usercar);
    SimulationComponents.push(Indicator);
    SimulationComponents.push(UserChoice);
    SimulationComponents.push(WrekPCcar);
    SimulationComponents.push(WrekUsercar);
    SimulationComponents.push(crashtext);
    SimulationComponents.push(Overtxt);
    SimulationComponents.push(Nicetxt);
    SimulationComponents.push(Replaybtn);
    SimulationComponents.push(Replaybtn_2);
    SimulationComponents.push(Replaybtn_3);
    SimulationComponents.push(Replaybtn_4);
    SimulationComponents.push(CrashSound);
    SimulationComponents.push(Cheer);
    
    for (const thisComponent of SimulationComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function SimulationRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Simulation' ---
    // get current time
    t = SimulationClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from Buttons
    if (UserChoice.keys) {
        if ((UserChoice.keys[0] === "a")) {
            userTurn = "left";
        } else {
            if ((UserChoice.keys[0] === "d")) {
                userTurn = "right";
            }
        }
    } else {
        userTurn = null;
    }
    
    // Run 'Each Frame' code from Position_Speed
    if ((userTurn === PCturn)) {
        if (((Math.abs((Usercar.pos[0] - PCcar.pos[0])) < 0.05) && (Math.abs((Usercar.pos[1] - PCcar.pos[1])) < 0.05))) {
            crash = true;
        }
    }
    crashx = Usercar.pos[0];
    crashy = Usercar.pos[1];
    if ((((Usercary >= 0.9) || (UserCarx >= 0.9)) || (UserCarx <= (- 0.9)))) {
        nice = true;
    }
    if ((! crash)) {
        if ((PCcary >= 0)) {
            PCcary -= 0.005;
        }
        if ((PCcary <= 0)) {
            if ((PCturn === "left")) {
                PCcarx -= 0.008;
            } else {
                if ((PCturn === "right")) {
                    PCcarx += 0.005;
                } else {
                    PCcary -= 0.005;
                }
            }
        }
    }
    if ((! crash)) {
        if ((Usercary <= 0)) {
            Usercary += 0.005;
        }
        if ((Usercary >= 0)) {
            if ((userTurn === "left")) {
                UserCarx -= 0.005;
            } else {
                if ((userTurn === "right")) {
                    UserCarx += 0.008;
                } else {
                    Usercary += 0.0075;
                }
            }
        }
    }
    if (Replaybtn_2.keys) {
        if ((Replaybtn_2.keys === "q")) {
            trials.finished = true;
            continueRoutine = false;
        }
    }
    if (Replaybtn_4.keys) {
        if ((Replaybtn_4.keys === "q")) {
            trials.finished = true;
            continueRoutine = false;
        }
    }
    
    
    // *ScrTxt* updates
    if (t >= 0.0 && ScrTxt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      ScrTxt.tStart = t;  // (not accounting for frame time here)
      ScrTxt.frameNStart = frameN;  // exact frame index
      
      ScrTxt.setAutoDraw(true);
    }
    
    
    // if ScrTxt is active this frame...
    if (ScrTxt.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *RoadH* updates
    if (t >= 0.0 && RoadH.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      RoadH.tStart = t;  // (not accounting for frame time here)
      RoadH.frameNStart = frameN;  // exact frame index
      
      RoadH.setAutoDraw(true);
    }
    
    
    // if RoadH is active this frame...
    if (RoadH.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *RoadV* updates
    if (t >= 0.0 && RoadV.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      RoadV.tStart = t;  // (not accounting for frame time here)
      RoadV.frameNStart = frameN;  // exact frame index
      
      RoadV.setAutoDraw(true);
    }
    
    
    // if RoadV is active this frame...
    if (RoadV.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *PCcar* updates
    if (t >= 0.0 && PCcar.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      PCcar.setPos([PCcarx, PCcary], false);
      // keep track of start time/frame for later
      PCcar.tStart = t;  // (not accounting for frame time here)
      PCcar.frameNStart = frameN;  // exact frame index
      
      PCcar.setAutoDraw(true);
    }
    
    
    // if PCcar is active this frame...
    if (PCcar.status === PsychoJS.Status.STARTED) {
      // update params
      PCcar.setPos([PCcarx, PCcary], false);
    }
    
    
    // *Usercar* updates
    if (t >= 0.0 && Usercar.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      Usercar.setPos([UserCarx, Usercary], false);
      // keep track of start time/frame for later
      Usercar.tStart = t;  // (not accounting for frame time here)
      Usercar.frameNStart = frameN;  // exact frame index
      
      Usercar.setAutoDraw(true);
    }
    
    
    // if Usercar is active this frame...
    if (Usercar.status === PsychoJS.Status.STARTED) {
      // update params
      Usercar.setPos([UserCarx, Usercary], false);
    }
    
    
    // *Indicator* updates
    if (t >= 0.8 && Indicator.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      Indicator.setFillColor(new util.Color(PCcolor), false);
      Indicator.setPos([PCcarx, PCcary], false);
      Indicator.setLineColor(new util.Color(PCcolor), false);
      // keep track of start time/frame for later
      Indicator.tStart = t;  // (not accounting for frame time here)
      Indicator.frameNStart = frameN;  // exact frame index
      
      Indicator.setAutoDraw(true);
    }
    
    
    // if Indicator is active this frame...
    if (Indicator.status === PsychoJS.Status.STARTED) {
      // update params
      Indicator.setFillColor(new util.Color(PCcolor), false);
      Indicator.setPos([PCcarx, PCcary], false);
      Indicator.setLineColor(new util.Color(PCcolor), false);
    }
    
    frameRemains = 0.8 + 2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Indicator.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Indicator.tStop = t;  // not accounting for scr refresh
      Indicator.frameNStop = frameN;  // exact frame index
      // update status
      Indicator.status = PsychoJS.Status.FINISHED;
      Indicator.setAutoDraw(false);
    }
    
    
    // *UserChoice* updates
    if (t >= 0 && UserChoice.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      UserChoice.tStart = t;  // (not accounting for frame time here)
      UserChoice.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { UserChoice.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { UserChoice.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { UserChoice.clearEvents(); });
    }
    if (UserChoice.status === PsychoJS.Status.STARTED && Boolean((Usercary >= 0))) {
      // keep track of stop time/frame for later
      UserChoice.tStop = t;  // not accounting for scr refresh
      UserChoice.frameNStop = frameN;  // exact frame index
      // update status
      UserChoice.status = PsychoJS.Status.FINISHED;
      if (UserChoice.status === PsychoJS.Status.STARTED && Boolean((Usercary >= 0))) {
        // keep track of stop time/frame for later
        UserChoice.tStop = t;  // not accounting for scr refresh
        UserChoice.frameNStop = frameN;  // exact frame index
        // update status
        UserChoice.status = PsychoJS.Status.FINISHED;
        UserChoice.status = PsychoJS.Status.FINISHED;
          }
        
      }
      
      // if UserChoice is active this frame...
      if (UserChoice.status === PsychoJS.Status.STARTED) {
        let theseKeys = UserChoice.getKeys({
          keyList: typeof ['a','d'] === 'string' ? [['a','d']] : ['a','d'], 
          waitRelease: false
        });
        _UserChoice_allKeys = _UserChoice_allKeys.concat(theseKeys);
        if (_UserChoice_allKeys.length > 0) {
          UserChoice.keys = _UserChoice_allKeys[0].name;  // just the first key pressed
          UserChoice.rt = _UserChoice_allKeys[0].rt;
          UserChoice.duration = _UserChoice_allKeys[0].duration;
        }
      }
      
      
      // *WrekPCcar* updates
      if (((crash == True)) && WrekPCcar.status === PsychoJS.Status.NOT_STARTED) {
        // update params
        WrekPCcar.setPos([PCcarx, PCcary], false);
        // keep track of start time/frame for later
        WrekPCcar.tStart = t;  // (not accounting for frame time here)
        WrekPCcar.frameNStart = frameN;  // exact frame index
        
        WrekPCcar.setAutoDraw(true);
      }
      
      
      // if WrekPCcar is active this frame...
      if (WrekPCcar.status === PsychoJS.Status.STARTED) {
        // update params
        WrekPCcar.setPos([PCcarx, PCcary], false);
      }
      
      
      // *WrekUsercar* updates
      if (((crash == True)) && WrekUsercar.status === PsychoJS.Status.NOT_STARTED) {
        // update params
        WrekUsercar.setPos([UserCarx, Usercary], false);
        // keep track of start time/frame for later
        WrekUsercar.tStart = t;  // (not accounting for frame time here)
        WrekUsercar.frameNStart = frameN;  // exact frame index
        
        WrekUsercar.setAutoDraw(true);
      }
      
      
      // if WrekUsercar is active this frame...
      if (WrekUsercar.status === PsychoJS.Status.STARTED) {
        // update params
        WrekUsercar.setPos([UserCarx, Usercary], false);
      }
      
      
      // *crashtext* updates
      if (((crash == True)) && crashtext.status === PsychoJS.Status.NOT_STARTED) {
        // update params
        crashtext.setPos([crashx, crashy], false);
        // keep track of start time/frame for later
        crashtext.tStart = t;  // (not accounting for frame time here)
        crashtext.frameNStart = frameN;  // exact frame index
        
        crashtext.setAutoDraw(true);
      }
      
      
      // if crashtext is active this frame...
      if (crashtext.status === PsychoJS.Status.STARTED) {
        // update params
        crashtext.setPos([crashx, crashy], false);
      }
      
      
      // *Overtxt* updates
      if (((crash == True)) && Overtxt.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        Overtxt.tStart = t;  // (not accounting for frame time here)
        Overtxt.frameNStart = frameN;  // exact frame index
        
        Overtxt.setAutoDraw(true);
      }
      
      
      // if Overtxt is active this frame...
      if (Overtxt.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *Nicetxt* updates
      if (((nice == True)) && Nicetxt.status === PsychoJS.Status.NOT_STARTED) {
        // update params
        Nicetxt.setPos([0, 0], false);
        // keep track of start time/frame for later
        Nicetxt.tStart = t;  // (not accounting for frame time here)
        Nicetxt.frameNStart = frameN;  // exact frame index
        
        Nicetxt.setAutoDraw(true);
      }
      
      
      // if Nicetxt is active this frame...
      if (Nicetxt.status === PsychoJS.Status.STARTED) {
        // update params
        Nicetxt.setPos([0, 0], false);
      }
      
      
      // *Replaybtn* updates
      if (((crash == True)) && Replaybtn.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        Replaybtn.tStart = t;  // (not accounting for frame time here)
        Replaybtn.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { Replaybtn.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { Replaybtn.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { Replaybtn.clearEvents(); });
      }
      
      // if Replaybtn is active this frame...
      if (Replaybtn.status === PsychoJS.Status.STARTED) {
        let theseKeys = Replaybtn.getKeys({
          keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
          waitRelease: false
        });
        _Replaybtn_allKeys = _Replaybtn_allKeys.concat(theseKeys);
        if (_Replaybtn_allKeys.length > 0) {
          Replaybtn.keys = _Replaybtn_allKeys[0].name;  // just the first key pressed
          Replaybtn.rt = _Replaybtn_allKeys[0].rt;
          Replaybtn.duration = _Replaybtn_allKeys[0].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      
      // *Replaybtn_2* updates
      if (((crash == True)) && Replaybtn_2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        Replaybtn_2.tStart = t;  // (not accounting for frame time here)
        Replaybtn_2.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { Replaybtn_2.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { Replaybtn_2.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { Replaybtn_2.clearEvents(); });
      }
      
      // if Replaybtn_2 is active this frame...
      if (Replaybtn_2.status === PsychoJS.Status.STARTED) {
        let theseKeys = Replaybtn_2.getKeys({
          keyList: typeof 'q' === 'string' ? ['q'] : 'q', 
          waitRelease: false
        });
        _Replaybtn_2_allKeys = _Replaybtn_2_allKeys.concat(theseKeys);
        if (_Replaybtn_2_allKeys.length > 0) {
          Replaybtn_2.keys = _Replaybtn_2_allKeys[0].name;  // just the first key pressed
          Replaybtn_2.rt = _Replaybtn_2_allKeys[0].rt;
          Replaybtn_2.duration = _Replaybtn_2_allKeys[0].duration;
        }
      }
      
      
      // *Replaybtn_3* updates
      if (((nice == True)) && Replaybtn_3.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        Replaybtn_3.tStart = t;  // (not accounting for frame time here)
        Replaybtn_3.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { Replaybtn_3.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { Replaybtn_3.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { Replaybtn_3.clearEvents(); });
      }
      
      // if Replaybtn_3 is active this frame...
      if (Replaybtn_3.status === PsychoJS.Status.STARTED) {
        let theseKeys = Replaybtn_3.getKeys({
          keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
          waitRelease: false
        });
        _Replaybtn_3_allKeys = _Replaybtn_3_allKeys.concat(theseKeys);
        if (_Replaybtn_3_allKeys.length > 0) {
          Replaybtn_3.keys = _Replaybtn_3_allKeys[0].name;  // just the first key pressed
          Replaybtn_3.rt = _Replaybtn_3_allKeys[0].rt;
          Replaybtn_3.duration = _Replaybtn_3_allKeys[0].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      
      // *Replaybtn_4* updates
      if (((nice == True)) && Replaybtn_4.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        Replaybtn_4.tStart = t;  // (not accounting for frame time here)
        Replaybtn_4.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { Replaybtn_4.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { Replaybtn_4.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { Replaybtn_4.clearEvents(); });
      }
      
      // if Replaybtn_4 is active this frame...
      if (Replaybtn_4.status === PsychoJS.Status.STARTED) {
        let theseKeys = Replaybtn_4.getKeys({
          keyList: typeof 'q' === 'string' ? ['q'] : 'q', 
          waitRelease: false
        });
        _Replaybtn_4_allKeys = _Replaybtn_4_allKeys.concat(theseKeys);
        if (_Replaybtn_4_allKeys.length > 0) {
          Replaybtn_4.keys = _Replaybtn_4_allKeys[0].name;  // just the first key pressed
          Replaybtn_4.rt = _Replaybtn_4_allKeys[0].rt;
          Replaybtn_4.duration = _Replaybtn_4_allKeys[0].duration;
        }
      }
      
      if (CrashSound.status === STARTED) {
          CrashSound.isPlaying = true;
          if (t >= (CrashSound.getDuration() + CrashSound.tStart)) {
              CrashSound.isFinished = true;
          }
      }
      // start/stop CrashSound
      if (((crash == True)) && CrashSound.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        CrashSound.tStart = t;  // (not accounting for frame time here)
        CrashSound.frameNStart = frameN;  // exact frame index
        
        psychoJS.window.callOnFlip(function(){ CrashSound.play(); });  // screen flip
        CrashSound.status = PsychoJS.Status.STARTED;
      }
      if (CrashSound.status === PsychoJS.Status.STARTED && Boolean(false) || CrashSound.isFinished) {
        // keep track of stop time/frame for later
        CrashSound.tStop = t;  // not accounting for scr refresh
        CrashSound.frameNStop = frameN;  // exact frame index
        // update status
        CrashSound.status = PsychoJS.Status.FINISHED;
        // stop playback
        CrashSound.stop();
      }
      if (Cheer.status === STARTED) {
          Cheer.isPlaying = true;
          if (t >= (Cheer.getDuration() + Cheer.tStart)) {
              Cheer.isFinished = true;
          }
      }
      // start/stop Cheer
      if (((nice == True)) && Cheer.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        Cheer.tStart = t;  // (not accounting for frame time here)
        Cheer.frameNStart = frameN;  // exact frame index
        
        psychoJS.window.callOnFlip(function(){ Cheer.play(); });  // screen flip
        Cheer.status = PsychoJS.Status.STARTED;
      }
      if (Cheer.status === PsychoJS.Status.STARTED && t >= (Cheer.tStart + 2) || Cheer.isFinished) {
        // keep track of stop time/frame for later
        Cheer.tStop = t;  // not accounting for scr refresh
        Cheer.frameNStop = frameN;  // exact frame index
        // update status
        Cheer.status = PsychoJS.Status.FINISHED;
        // stop playback
        Cheer.stop();
      }
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of SimulationComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  function SimulationRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'Simulation' ---
      for (const thisComponent of SimulationComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('Simulation.stopped', globalClock.getTime());
      // Run 'End Routine' code from ScrCde
      if ((nice === true)) {
          num += 1;
      } else {
          if ((crash === true)) {
              num -= 1;
          }
      }
      scr = util.round(((num / trials.nTotal) * 100));
      fb = (("Accuracy:" + scr.toString()) + "%");
      
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(UserChoice.corr, level);
      }
      psychoJS.experiment.addData('UserChoice.keys', UserChoice.keys);
      if (typeof UserChoice.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('UserChoice.rt', UserChoice.rt);
          psychoJS.experiment.addData('UserChoice.duration', UserChoice.duration);
          }
      
      UserChoice.stop();
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(Replaybtn.corr, level);
      }
      psychoJS.experiment.addData('Replaybtn.keys', Replaybtn.keys);
      if (typeof Replaybtn.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('Replaybtn.rt', Replaybtn.rt);
          psychoJS.experiment.addData('Replaybtn.duration', Replaybtn.duration);
          routineTimer.reset();
          }
      
      Replaybtn.stop();
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(Replaybtn_2.corr, level);
      }
      psychoJS.experiment.addData('Replaybtn_2.keys', Replaybtn_2.keys);
      if (typeof Replaybtn_2.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('Replaybtn_2.rt', Replaybtn_2.rt);
          psychoJS.experiment.addData('Replaybtn_2.duration', Replaybtn_2.duration);
          }
      
      Replaybtn_2.stop();
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(Replaybtn_3.corr, level);
      }
      psychoJS.experiment.addData('Replaybtn_3.keys', Replaybtn_3.keys);
      if (typeof Replaybtn_3.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('Replaybtn_3.rt', Replaybtn_3.rt);
          psychoJS.experiment.addData('Replaybtn_3.duration', Replaybtn_3.duration);
          routineTimer.reset();
          }
      
      Replaybtn_3.stop();
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(Replaybtn_4.corr, level);
      }
      psychoJS.experiment.addData('Replaybtn_4.keys', Replaybtn_4.keys);
      if (typeof Replaybtn_4.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('Replaybtn_4.rt', Replaybtn_4.rt);
          psychoJS.experiment.addData('Replaybtn_4.duration', Replaybtn_4.duration);
          }
      
      Replaybtn_4.stop();
      CrashSound.stop();  // ensure sound has stopped at end of Routine
      Cheer.stop();  // ensure sound has stopped at end of Routine
      // the Routine "Simulation" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  function EndRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'End' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      EndClock.reset(routineTimer.getTime());
      routineTimer.add(4.000000);
      EndMaxDurationReached = false;
      // update component parameters for each repeat
      psychoJS.experiment.addData('End.started', globalClock.getTime());
      EndMaxDuration = null
      // keep track of which components have finished
      EndComponents = [];
      EndComponents.push(Thanks);
      
      for (const thisComponent of EndComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  function EndRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'End' ---
      // get current time
      t = EndClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *Thanks* updates
      if (t >= 0.0 && Thanks.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        Thanks.tStart = t;  // (not accounting for frame time here)
        Thanks.frameNStart = frameN;  // exact frame index
        
        Thanks.setAutoDraw(true);
      }
      
      
      // if Thanks is active this frame...
      if (Thanks.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 4 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (Thanks.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        Thanks.tStop = t;  // not accounting for scr refresh
        Thanks.frameNStop = frameN;  // exact frame index
        // update status
        Thanks.status = PsychoJS.Status.FINISHED;
        Thanks.setAutoDraw(false);
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of EndComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  function EndRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'End' ---
      for (const thisComponent of EndComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('End.stopped', globalClock.getTime());
      if (routineForceEnded) {
          routineTimer.reset();} else if (EndMaxDurationReached) {
          EndClock.add(EndMaxDuration);
      } else {
          EndClock.add(4.000000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  function importConditions(currentLoop) {
    return async function () {
      psychoJS.importAttributes(currentLoop.getCurrentTrial());
      return Scheduler.Event.NEXT;
      };
  }
  
  async function quitPsychoJS(message, isCompleted) {
    // Check for and save orphaned data
    if (psychoJS.experiment.isEntryEmpty()) {
      psychoJS.experiment.nextEntry();
    }
    psychoJS.window.close();
    psychoJS.quit({message: message, isCompleted: isCompleted});
    
    return Scheduler.Event.QUIT;
  }
