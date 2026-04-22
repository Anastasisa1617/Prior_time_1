/******************** 
 * Prior_Exp_1 *
 ********************/


// store info about the experiment session:
let expName = 'Prior_exp_1';  // from the Builder filename that created this script
let expInfo = {
    'participant': '',
    'session': '001',
    'gender': ["male", "female"],
    'age': '',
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
  color: new util.Color([0,0,0]),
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
flowScheduler.add(instrRoutineBegin());
flowScheduler.add(instrRoutineEachFrame());
flowScheduler.add(instrRoutineEnd());
const test_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(test_loopLoopBegin(test_loopLoopScheduler));
flowScheduler.add(test_loopLoopScheduler);
flowScheduler.add(test_loopLoopEnd);


flowScheduler.add(train_instrRoutineBegin());
flowScheduler.add(train_instrRoutineEachFrame());
flowScheduler.add(train_instrRoutineEnd());
const train_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(train_loopLoopBegin(train_loopLoopScheduler));
flowScheduler.add(train_loopLoopScheduler);
flowScheduler.add(train_loopLoopEnd);






const cond_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(cond_loopLoopBegin(cond_loopLoopScheduler));
flowScheduler.add(cond_loopLoopScheduler);
flowScheduler.add(cond_loopLoopEnd);































flowScheduler.add(byeRoutineBegin());
flowScheduler.add(byeRoutineEachFrame());
flowScheduler.add(byeRoutineEnd());
flowScheduler.add(onlineRoutineBegin());
flowScheduler.add(onlineRoutineEachFrame());
flowScheduler.add(onlineRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'train_time_stim.xlsx', 'path': 'train_time_stim.xlsx'},
    {'name': 'random_block.xlsx', 'path': 'random_block.xlsx'},
    {'name': 'time_stim.xlsx', 'path': 'time_stim.xlsx'},
    {'name': 'time_stim.xlsx', 'path': 'time_stim.xlsx'},
    {'name': 'time_stim.xlsx', 'path': 'time_stim.xlsx'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.1.3';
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


var instrClock;
var instr_text;
var instr_stop_key;
var testClock;
var questions;
var queue;
var passed;
var current_q_index;
var current_q;
var test_text;
var test_key_resp;
var train_instrClock;
var train_instr_text;
var train_instr_stop;
var maskClock;
var mask_polygon;
var train_refClock;
var train_ref_polygon;
var time_startClock;
var start_reprod_key;
var train_time_ansClock;
var train_reprod_polygon;
var train_stop_reprod_key;
var SOJClock;
var SOJ_text;
var SOJ_key;
var control_instrClock;
var control_instr_text;
var stop_control_instr;
var ref_contrClock;
var ref_contr_polygon;
var time_ans_contrClock;
var reprod_contr_polygon;
var stop_reprod_contr;
var easy_instrClock;
var easy_instr_text;
var stop_easy_instr;
var ref_easyClock;
var ref_easy_polygon;
var time_ans_easyClock;
var stop_reprod_easy;
var reprod_easy_polygon;
var hard_instrClock;
var hard_instr_text;
var stop_hard_instr;
var ref_hardClock;
var ref_hard_polygon;
var time_ans_hardClock;
var stop_reprod_hard;
var reprod_hard_polygon;
var byeClock;
var bye_text;
var onlineClock;
var online_text;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "instr"
  instrClock = new util.Clock();
  instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'instr_text',
    text: 'В предложенном эксперименте вам нужно будет воспроизводить временные интервалы \n\nВесь эксперимент займет до 20 минут. Сядьте в тихую комнату, где вас не будут отвлекать. Поставьте, пожалуйста, телефон в беззвучный режим и уберите все часы из поля видимости. \n\nЭксперимент состоит из трех частей, которые различаются по сложности задачи оценки времени. Перед каждым блоком будет инструкция и немного времени, чтобы отдохнуть. \n\nОдна экспериментальная проба любой части выглядит так: \n1. На экране появится белая фигура на некоторый промежуток времени. \n2. После того, как она пропадет, вам нужно нажать ПРОБЕЛ, чтобы повторить длительность. \n3. На экране появится черная фигура. Вам нужно снова нажать ПРОБЕЛ, когда посчитаете, что прошло ровно столько же времени, сколько на экране была белая.   \n4. Вам нужно дать оценку собственной точности с помощью пяти клавиш. Нажмите: \n\n1 – если думаете, что точно недооценили временной интервал. Например, белый квадрат был на экране 1 минуту, а черный квадрат вы оставили только на 45 секунд.\n2 – если думаете, что скорее недооценили временной интервал. Например, вы старались воспроизвести как можно точнее, но подозреваете, что нажали на пробел второй раз слишком рано. \n3 – если думаете, что повторили интервал достаточно точно. Речь не идет о воспроизведении с точностью до миллисекунд. \n4 – если думаете, что скорее переоценили временной интервал. Например, вы старались повторить интервал как можно точнее, но вам кажется, что вы нажали на пробел второй раз слишком поздно. \n5 – если думаете, что точно переоценили временной интервал. Например, белый квадрат был на экране 1 секунду, а черный квадрат на 3 секунды. \n\nНЕ используйте внутренний счет или ритмичные звуки для измерения времени, опирайтесь на собственные ощущения и старайтесь повторять интервалы как можно точнее. Над оценкой собственной точности не раздумывайте слишком долго, в основе ответа должны лежать ваши чувства. \n\nСейчас будет несколько вопросов на понимание инструкции. Для продолжения нажмите ПРОБЕЛ\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  instr_stop_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "test"
  testClock = new util.Clock();
  // Run 'Begin Experiment' code from test_code
  // Список вопросов
  questions = [
      {text: "Какую клавишу нажимать, когда увидите фигуру?\n\n1 - Пробел\n2 - Enter\n3 - Любую\n4 - Ничего не нажимать", correct: 4},
      {text: "Что нужно воспроизводить после исчезновения фигуры?\n\n1 - Цвет фигуры\n2 - Длительность показа фигуры\n3 - Размер фигуры\n4 - Количество фигур", correct: 2},
      {text: "Фигура появляется на ... ?\n\n1 - Разное время\n2 - Одно и то же время\n3 - 1 секунду\n4 - 4 или 8 секунд", correct: 1},
      {text: "Что нужно нажать при оценке своего ответа, если уверены, что прождали слишком много?\n\n1 - Клавишу 1\n2 - Пробел\n3 - Клавишу 4\n4 - Клавишу 5", correct: 4},
      {text: "Что нужно нажать при оценке своего ответа, если подозреваете, что выждали слишком мало?\n\n1 - Клавишу 1\n2 - Клавишу 2\n3 - Клавишу Enter\n4 - Клавишу 3", correct: 2},
      {text: "Чем отличаются три экспериментальных блока?\n\n1 - Количеством стимулов\n2 - Формой стимулов\n3 - Сложностью задачи\n4 - Ничем", correct: 3}
  ];
  
  queue = Array.from({length: questions.length}, (_, i) => i);
  passed = new Array(questions.length).fill(false);
  current_q_index = 0;
  current_q = queue[current_q_index];
  test_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'test_text',
    text: 'Any text\n\nincluding line breaks',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  test_key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "train_instr"
  train_instrClock = new util.Clock();
  train_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'train_instr_text',
    text: 'Отлично! \nСейчас будет несколько тренировочных проб\nДля продолжения нажмите ПРОБЕЛ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  train_instr_stop = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "mask"
  maskClock = new util.Clock();
  mask_polygon = new visual.ShapeStim ({
    win: psychoJS.window, name: 'mask_polygon', 
    vertices: 'cross', size:[0.3, 0.3],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "train_ref"
  train_refClock = new util.Clock();
  train_ref_polygon = new visual.Rect ({
    win: psychoJS.window, name: 'train_ref_polygon', 
    width: [0.3, 0.3][0], height: [0.3, 0.3][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "time_start"
  time_startClock = new util.Clock();
  start_reprod_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "train_time_ans"
  train_time_ansClock = new util.Clock();
  train_reprod_polygon = new visual.Rect ({
    win: psychoJS.window, name: 'train_reprod_polygon', 
    width: [0.3, 0.3][0], height: [0.3, 0.3][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('black'), 
    fillColor: new util.Color('black'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  train_stop_reprod_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "SOJ"
  SOJClock = new util.Clock();
  SOJ_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'SOJ_text',
    text: 'Насколько точно вы воспроизвели интервал? \n\n1 – точно недооценил\n2 – скорее недооценил\n3 – точно оценил\n4 – скорее переоценил\n5 – точно переоценил',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  SOJ_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "control_instr"
  control_instrClock = new util.Clock();
  control_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'control_instr_text',
    text: 'Сейчас начнется экспериментальный блок\n\nДанный набор стимулов еще НЕ БЫЛ ОЦЕНЕН группой экспертов по сложности точного повторения\n\nДля продолжения нажмите ПРОБЕЛ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  stop_control_instr = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "ref_contr"
  ref_contrClock = new util.Clock();
  ref_contr_polygon = new visual.Rect ({
    win: psychoJS.window, name: 'ref_contr_polygon', 
    width: [0.3, 0.3][0], height: [0.3, 0.3][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "time_ans_contr"
  time_ans_contrClock = new util.Clock();
  reprod_contr_polygon = new visual.Rect ({
    win: psychoJS.window, name: 'reprod_contr_polygon', 
    width: [0.3, 0.3][0], height: [0.3, 0.3][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('black'), 
    fillColor: new util.Color('black'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  stop_reprod_contr = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "easy_instr"
  easy_instrClock = new util.Clock();
  easy_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'easy_instr_text',
    text: 'Сейчас начнется экспериментальный блок\n\nДанный набор стимулов был классифицирован группой экспертов как ЛЕГКИЙ для точного повторения\n\nДля продолжения нажмите ПРОБЕЛ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  stop_easy_instr = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "ref_easy"
  ref_easyClock = new util.Clock();
  ref_easy_polygon = new visual.Polygon({
    win: psychoJS.window, name: 'ref_easy_polygon', 
    edges: 100, size:[0.3, 0.3],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "time_ans_easy"
  time_ans_easyClock = new util.Clock();
  stop_reprod_easy = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  reprod_easy_polygon = new visual.Polygon({
    win: psychoJS.window, name: 'reprod_easy_polygon', 
    edges: 100, size:[0.3, 0.3],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('black'), 
    fillColor: new util.Color('black'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -1, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "hard_instr"
  hard_instrClock = new util.Clock();
  hard_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'hard_instr_text',
    text: 'Сейчас начнется экспериментальный блок\n\nДанный набор стимулов был классифицирован группой экспертов как СЛОЖНЫЙ для точного повторения\n\nДля продолжения нажмите ПРОБЕЛ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  stop_hard_instr = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "ref_hard"
  ref_hardClock = new util.Clock();
  ref_hard_polygon = new visual.ShapeStim ({
    win: psychoJS.window, name: 'ref_hard_polygon', 
    vertices: [[-[0.3, 0.3][0]/2.0, -[0.3, 0.3][1]/2.0], [+[0.3, 0.3][0]/2.0, -[0.3, 0.3][1]/2.0], [0, [0.3, 0.3][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "time_ans_hard"
  time_ans_hardClock = new util.Clock();
  stop_reprod_hard = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  reprod_hard_polygon = new visual.ShapeStim ({
    win: psychoJS.window, name: 'reprod_hard_polygon', 
    vertices: [[-[0.3, 0.3][0]/2.0, -[0.3, 0.3][1]/2.0], [+[0.3, 0.3][0]/2.0, -[0.3, 0.3][1]/2.0], [0, [0.3, 0.3][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('black'), 
    fillColor: new util.Color('black'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -1, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "bye"
  byeClock = new util.Clock();
  bye_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'bye_text',
    text: 'Спасибо за прохождение эксперимента! \nНе закрывайте эксперимент до завершения сохранения данных\nНе забудьте написать в личные сообщения @shiny_shianni для получения мема\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "online"
  onlineClock = new util.Clock();
  online_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'online_text',
    text: 'Эксперимент сохраняется…',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var instrMaxDurationReached;
var _instr_stop_key_allKeys;
var instrMaxDuration;
var instrComponents;
function instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instrClock.reset();
    routineTimer.reset();
    instrMaxDurationReached = false;
    // update component parameters for each repeat
    instr_stop_key.keys = undefined;
    instr_stop_key.rt = undefined;
    _instr_stop_key_allKeys = [];
    psychoJS.experiment.addData('instr.started', globalClock.getTime());
    instrMaxDuration = null
    // keep track of which components have finished
    instrComponents = [];
    instrComponents.push(instr_text);
    instrComponents.push(instr_stop_key);
    
    instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instr' ---
    // get current time
    t = instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instr_text* updates
    if (t >= 0.0 && instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instr_text.tStart = t;  // (not accounting for frame time here)
      instr_text.frameNStart = frameN;  // exact frame index
      
      instr_text.setAutoDraw(true);
    }
    
    
    // if instr_text is active this frame...
    if (instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *instr_stop_key* updates
    if (t >= 0.0 && instr_stop_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instr_stop_key.tStart = t;  // (not accounting for frame time here)
      instr_stop_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { instr_stop_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { instr_stop_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { instr_stop_key.clearEvents(); });
    }
    
    // if instr_stop_key is active this frame...
    if (instr_stop_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = instr_stop_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _instr_stop_key_allKeys = _instr_stop_key_allKeys.concat(theseKeys);
      if (_instr_stop_key_allKeys.length > 0) {
        instr_stop_key.keys = _instr_stop_key_allKeys[_instr_stop_key_allKeys.length - 1].name;  // just the last key pressed
        instr_stop_key.rt = _instr_stop_key_allKeys[_instr_stop_key_allKeys.length - 1].rt;
        instr_stop_key.duration = _instr_stop_key_allKeys[_instr_stop_key_allKeys.length - 1].duration;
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
    instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instr' ---
    instrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('instr.stopped', globalClock.getTime());
    instr_stop_key.stop();
    // the Routine "instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var test_loop;
function test_loopLoopBegin(test_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    test_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 100, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'test_loop'
    });
    psychoJS.experiment.addLoop(test_loop); // add the loop to the experiment
    currentLoop = test_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    test_loop.forEach(function() {
      snapshot = test_loop.getSnapshot();
    
      test_loopLoopScheduler.add(importConditions(snapshot));
      test_loopLoopScheduler.add(testRoutineBegin(snapshot));
      test_loopLoopScheduler.add(testRoutineEachFrame());
      test_loopLoopScheduler.add(testRoutineEnd(snapshot));
      test_loopLoopScheduler.add(test_loopLoopEndIteration(test_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function test_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(test_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function test_loopLoopEndIteration(scheduler, snapshot) {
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


var train_loop;
function train_loopLoopBegin(train_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    train_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'train_time_stim.xlsx',
      seed: undefined, name: 'train_loop'
    });
    psychoJS.experiment.addLoop(train_loop); // add the loop to the experiment
    currentLoop = train_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    train_loop.forEach(function() {
      snapshot = train_loop.getSnapshot();
    
      train_loopLoopScheduler.add(importConditions(snapshot));
      train_loopLoopScheduler.add(maskRoutineBegin(snapshot));
      train_loopLoopScheduler.add(maskRoutineEachFrame());
      train_loopLoopScheduler.add(maskRoutineEnd(snapshot));
      train_loopLoopScheduler.add(train_refRoutineBegin(snapshot));
      train_loopLoopScheduler.add(train_refRoutineEachFrame());
      train_loopLoopScheduler.add(train_refRoutineEnd(snapshot));
      train_loopLoopScheduler.add(time_startRoutineBegin(snapshot));
      train_loopLoopScheduler.add(time_startRoutineEachFrame());
      train_loopLoopScheduler.add(time_startRoutineEnd(snapshot));
      train_loopLoopScheduler.add(train_time_ansRoutineBegin(snapshot));
      train_loopLoopScheduler.add(train_time_ansRoutineEachFrame());
      train_loopLoopScheduler.add(train_time_ansRoutineEnd(snapshot));
      train_loopLoopScheduler.add(SOJRoutineBegin(snapshot));
      train_loopLoopScheduler.add(SOJRoutineEachFrame());
      train_loopLoopScheduler.add(SOJRoutineEnd(snapshot));
      train_loopLoopScheduler.add(train_loopLoopEndIteration(train_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function train_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(train_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function train_loopLoopEndIteration(scheduler, snapshot) {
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


var cond_loop;
function cond_loopLoopBegin(cond_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    cond_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.FULLRANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'random_block.xlsx',
      seed: undefined, name: 'cond_loop'
    });
    psychoJS.experiment.addLoop(cond_loop); // add the loop to the experiment
    currentLoop = cond_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    cond_loop.forEach(function() {
      snapshot = cond_loop.getSnapshot();
    
      cond_loopLoopScheduler.add(importConditions(snapshot));
      const cond_1_loopLoopScheduler = new Scheduler(psychoJS);
      cond_loopLoopScheduler.add(cond_1_loopLoopBegin(cond_1_loopLoopScheduler, snapshot));
      cond_loopLoopScheduler.add(cond_1_loopLoopScheduler);
      cond_loopLoopScheduler.add(cond_1_loopLoopEnd);
      const cond_2_loopLoopScheduler = new Scheduler(psychoJS);
      cond_loopLoopScheduler.add(cond_2_loopLoopBegin(cond_2_loopLoopScheduler, snapshot));
      cond_loopLoopScheduler.add(cond_2_loopLoopScheduler);
      cond_loopLoopScheduler.add(cond_2_loopLoopEnd);
      const cond_3_loopLoopScheduler = new Scheduler(psychoJS);
      cond_loopLoopScheduler.add(cond_3_loopLoopBegin(cond_3_loopLoopScheduler, snapshot));
      cond_loopLoopScheduler.add(cond_3_loopLoopScheduler);
      cond_loopLoopScheduler.add(cond_3_loopLoopEnd);
      cond_loopLoopScheduler.add(cond_loopLoopEndIteration(cond_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


var cond_1_loop;
function cond_1_loopLoopBegin(cond_1_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    cond_1_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: contrN, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'cond_1_loop'
    });
    psychoJS.experiment.addLoop(cond_1_loop); // add the loop to the experiment
    currentLoop = cond_1_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    cond_1_loop.forEach(function() {
      snapshot = cond_1_loop.getSnapshot();
    
      cond_1_loopLoopScheduler.add(importConditions(snapshot));
      cond_1_loopLoopScheduler.add(control_instrRoutineBegin(snapshot));
      cond_1_loopLoopScheduler.add(control_instrRoutineEachFrame());
      cond_1_loopLoopScheduler.add(control_instrRoutineEnd(snapshot));
      const contr_loopLoopScheduler = new Scheduler(psychoJS);
      cond_1_loopLoopScheduler.add(contr_loopLoopBegin(contr_loopLoopScheduler, snapshot));
      cond_1_loopLoopScheduler.add(contr_loopLoopScheduler);
      cond_1_loopLoopScheduler.add(contr_loopLoopEnd);
      cond_1_loopLoopScheduler.add(cond_1_loopLoopEndIteration(cond_1_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


var contr_loop;
function contr_loopLoopBegin(contr_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    contr_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'time_stim.xlsx',
      seed: undefined, name: 'contr_loop'
    });
    psychoJS.experiment.addLoop(contr_loop); // add the loop to the experiment
    currentLoop = contr_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    contr_loop.forEach(function() {
      snapshot = contr_loop.getSnapshot();
    
      contr_loopLoopScheduler.add(importConditions(snapshot));
      contr_loopLoopScheduler.add(maskRoutineBegin(snapshot));
      contr_loopLoopScheduler.add(maskRoutineEachFrame());
      contr_loopLoopScheduler.add(maskRoutineEnd(snapshot));
      contr_loopLoopScheduler.add(ref_contrRoutineBegin(snapshot));
      contr_loopLoopScheduler.add(ref_contrRoutineEachFrame());
      contr_loopLoopScheduler.add(ref_contrRoutineEnd(snapshot));
      contr_loopLoopScheduler.add(time_startRoutineBegin(snapshot));
      contr_loopLoopScheduler.add(time_startRoutineEachFrame());
      contr_loopLoopScheduler.add(time_startRoutineEnd(snapshot));
      contr_loopLoopScheduler.add(time_ans_contrRoutineBegin(snapshot));
      contr_loopLoopScheduler.add(time_ans_contrRoutineEachFrame());
      contr_loopLoopScheduler.add(time_ans_contrRoutineEnd(snapshot));
      contr_loopLoopScheduler.add(SOJRoutineBegin(snapshot));
      contr_loopLoopScheduler.add(SOJRoutineEachFrame());
      contr_loopLoopScheduler.add(SOJRoutineEnd(snapshot));
      contr_loopLoopScheduler.add(contr_loopLoopEndIteration(contr_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function contr_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(contr_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function contr_loopLoopEndIteration(scheduler, snapshot) {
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


async function cond_1_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(cond_1_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function cond_1_loopLoopEndIteration(scheduler, snapshot) {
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


var cond_2_loop;
function cond_2_loopLoopBegin(cond_2_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    cond_2_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: easyN, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'cond_2_loop'
    });
    psychoJS.experiment.addLoop(cond_2_loop); // add the loop to the experiment
    currentLoop = cond_2_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    cond_2_loop.forEach(function() {
      snapshot = cond_2_loop.getSnapshot();
    
      cond_2_loopLoopScheduler.add(importConditions(snapshot));
      cond_2_loopLoopScheduler.add(easy_instrRoutineBegin(snapshot));
      cond_2_loopLoopScheduler.add(easy_instrRoutineEachFrame());
      cond_2_loopLoopScheduler.add(easy_instrRoutineEnd(snapshot));
      const easy_loopLoopScheduler = new Scheduler(psychoJS);
      cond_2_loopLoopScheduler.add(easy_loopLoopBegin(easy_loopLoopScheduler, snapshot));
      cond_2_loopLoopScheduler.add(easy_loopLoopScheduler);
      cond_2_loopLoopScheduler.add(easy_loopLoopEnd);
      cond_2_loopLoopScheduler.add(cond_2_loopLoopEndIteration(cond_2_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


var easy_loop;
function easy_loopLoopBegin(easy_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    easy_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'time_stim.xlsx',
      seed: undefined, name: 'easy_loop'
    });
    psychoJS.experiment.addLoop(easy_loop); // add the loop to the experiment
    currentLoop = easy_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    easy_loop.forEach(function() {
      snapshot = easy_loop.getSnapshot();
    
      easy_loopLoopScheduler.add(importConditions(snapshot));
      easy_loopLoopScheduler.add(maskRoutineBegin(snapshot));
      easy_loopLoopScheduler.add(maskRoutineEachFrame());
      easy_loopLoopScheduler.add(maskRoutineEnd(snapshot));
      easy_loopLoopScheduler.add(ref_easyRoutineBegin(snapshot));
      easy_loopLoopScheduler.add(ref_easyRoutineEachFrame());
      easy_loopLoopScheduler.add(ref_easyRoutineEnd(snapshot));
      easy_loopLoopScheduler.add(time_startRoutineBegin(snapshot));
      easy_loopLoopScheduler.add(time_startRoutineEachFrame());
      easy_loopLoopScheduler.add(time_startRoutineEnd(snapshot));
      easy_loopLoopScheduler.add(time_ans_easyRoutineBegin(snapshot));
      easy_loopLoopScheduler.add(time_ans_easyRoutineEachFrame());
      easy_loopLoopScheduler.add(time_ans_easyRoutineEnd(snapshot));
      easy_loopLoopScheduler.add(SOJRoutineBegin(snapshot));
      easy_loopLoopScheduler.add(SOJRoutineEachFrame());
      easy_loopLoopScheduler.add(SOJRoutineEnd(snapshot));
      easy_loopLoopScheduler.add(easy_loopLoopEndIteration(easy_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function easy_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(easy_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function easy_loopLoopEndIteration(scheduler, snapshot) {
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


async function cond_2_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(cond_2_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function cond_2_loopLoopEndIteration(scheduler, snapshot) {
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


var cond_3_loop;
function cond_3_loopLoopBegin(cond_3_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    cond_3_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: hardN, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'cond_3_loop'
    });
    psychoJS.experiment.addLoop(cond_3_loop); // add the loop to the experiment
    currentLoop = cond_3_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    cond_3_loop.forEach(function() {
      snapshot = cond_3_loop.getSnapshot();
    
      cond_3_loopLoopScheduler.add(importConditions(snapshot));
      cond_3_loopLoopScheduler.add(hard_instrRoutineBegin(snapshot));
      cond_3_loopLoopScheduler.add(hard_instrRoutineEachFrame());
      cond_3_loopLoopScheduler.add(hard_instrRoutineEnd(snapshot));
      const hard_loopLoopScheduler = new Scheduler(psychoJS);
      cond_3_loopLoopScheduler.add(hard_loopLoopBegin(hard_loopLoopScheduler, snapshot));
      cond_3_loopLoopScheduler.add(hard_loopLoopScheduler);
      cond_3_loopLoopScheduler.add(hard_loopLoopEnd);
      cond_3_loopLoopScheduler.add(cond_3_loopLoopEndIteration(cond_3_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


var hard_loop;
function hard_loopLoopBegin(hard_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    hard_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'time_stim.xlsx',
      seed: undefined, name: 'hard_loop'
    });
    psychoJS.experiment.addLoop(hard_loop); // add the loop to the experiment
    currentLoop = hard_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    hard_loop.forEach(function() {
      snapshot = hard_loop.getSnapshot();
    
      hard_loopLoopScheduler.add(importConditions(snapshot));
      hard_loopLoopScheduler.add(maskRoutineBegin(snapshot));
      hard_loopLoopScheduler.add(maskRoutineEachFrame());
      hard_loopLoopScheduler.add(maskRoutineEnd(snapshot));
      hard_loopLoopScheduler.add(ref_hardRoutineBegin(snapshot));
      hard_loopLoopScheduler.add(ref_hardRoutineEachFrame());
      hard_loopLoopScheduler.add(ref_hardRoutineEnd(snapshot));
      hard_loopLoopScheduler.add(time_startRoutineBegin(snapshot));
      hard_loopLoopScheduler.add(time_startRoutineEachFrame());
      hard_loopLoopScheduler.add(time_startRoutineEnd(snapshot));
      hard_loopLoopScheduler.add(time_ans_hardRoutineBegin(snapshot));
      hard_loopLoopScheduler.add(time_ans_hardRoutineEachFrame());
      hard_loopLoopScheduler.add(time_ans_hardRoutineEnd(snapshot));
      hard_loopLoopScheduler.add(SOJRoutineBegin(snapshot));
      hard_loopLoopScheduler.add(SOJRoutineEachFrame());
      hard_loopLoopScheduler.add(SOJRoutineEnd(snapshot));
      hard_loopLoopScheduler.add(hard_loopLoopEndIteration(hard_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function hard_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(hard_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function hard_loopLoopEndIteration(scheduler, snapshot) {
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


async function cond_3_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(cond_3_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function cond_3_loopLoopEndIteration(scheduler, snapshot) {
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


async function cond_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(cond_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function cond_loopLoopEndIteration(scheduler, snapshot) {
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


var testMaxDurationReached;
var _test_key_resp_allKeys;
var testMaxDuration;
var testComponents;
function testRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    testClock.reset();
    routineTimer.reset();
    testMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from test_code
    if (passed.every(v => v === true)) {
        test_loop.finished = true;
        continueRoutine = false;
    } else {
        current_q = queue[current_q_index];
        test_text.setText(questions[current_q].text);
    }
    test_key_resp.keys = undefined;
    test_key_resp.rt = undefined;
    _test_key_resp_allKeys = [];
    psychoJS.experiment.addData('test.started', globalClock.getTime());
    testMaxDuration = null
    // keep track of which components have finished
    testComponents = [];
    testComponents.push(test_text);
    testComponents.push(test_key_resp);
    
    testComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function testRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test' ---
    // get current time
    t = testClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *test_text* updates
    if (t >= 0.0 && test_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      test_text.tStart = t;  // (not accounting for frame time here)
      test_text.frameNStart = frameN;  // exact frame index
      
      test_text.setAutoDraw(true);
    }
    
    
    // if test_text is active this frame...
    if (test_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *test_key_resp* updates
    if (t >= 0.0 && test_key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      test_key_resp.tStart = t;  // (not accounting for frame time here)
      test_key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { test_key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { test_key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { test_key_resp.clearEvents(); });
    }
    
    // if test_key_resp is active this frame...
    if (test_key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = test_key_resp.getKeys({
        keyList: typeof ['1','2','3','4'] === 'string' ? [['1','2','3','4']] : ['1','2','3','4'], 
        waitRelease: false
      });
      _test_key_resp_allKeys = _test_key_resp_allKeys.concat(theseKeys);
      if (_test_key_resp_allKeys.length > 0) {
        test_key_resp.keys = _test_key_resp_allKeys[_test_key_resp_allKeys.length - 1].name;  // just the last key pressed
        test_key_resp.rt = _test_key_resp_allKeys[_test_key_resp_allKeys.length - 1].rt;
        test_key_resp.duration = _test_key_resp_allKeys[_test_key_resp_allKeys.length - 1].duration;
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
    testComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var response;
function testRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'test' ---
    testComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('test.stopped', globalClock.getTime());
    // Run 'End Routine' code from test_code
    if (test_key_resp.keys) {
        let response = test_key_resp.keys;
        if (Array.isArray(response)) response = response[0];
        let user_answer = parseInt(response);
        if (user_answer === questions[current_q].correct) {
            passed[current_q] = true;
            current_q_index++;
        } else {
            queue.push(queue.splice(current_q_index, 1)[0]);
        }
        if (current_q_index >= queue.length) {
            current_q_index = 0;
        }
    }
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(test_key_resp.corr, level);
    }
    psychoJS.experiment.addData('test_key_resp.keys', test_key_resp.keys);
    if (typeof test_key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('test_key_resp.rt', test_key_resp.rt);
        psychoJS.experiment.addData('test_key_resp.duration', test_key_resp.duration);
        routineTimer.reset();
        }
    
    test_key_resp.stop();
    // the Routine "test" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var train_instrMaxDurationReached;
var _train_instr_stop_allKeys;
var train_instrMaxDuration;
var train_instrComponents;
function train_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'train_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    train_instrClock.reset();
    routineTimer.reset();
    train_instrMaxDurationReached = false;
    // update component parameters for each repeat
    train_instr_stop.keys = undefined;
    train_instr_stop.rt = undefined;
    _train_instr_stop_allKeys = [];
    psychoJS.experiment.addData('train_instr.started', globalClock.getTime());
    train_instrMaxDuration = null
    // keep track of which components have finished
    train_instrComponents = [];
    train_instrComponents.push(train_instr_text);
    train_instrComponents.push(train_instr_stop);
    
    train_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function train_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'train_instr' ---
    // get current time
    t = train_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *train_instr_text* updates
    if (t >= 0.0 && train_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      train_instr_text.tStart = t;  // (not accounting for frame time here)
      train_instr_text.frameNStart = frameN;  // exact frame index
      
      train_instr_text.setAutoDraw(true);
    }
    
    
    // if train_instr_text is active this frame...
    if (train_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *train_instr_stop* updates
    if (t >= 0.0 && train_instr_stop.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      train_instr_stop.tStart = t;  // (not accounting for frame time here)
      train_instr_stop.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { train_instr_stop.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { train_instr_stop.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { train_instr_stop.clearEvents(); });
    }
    
    // if train_instr_stop is active this frame...
    if (train_instr_stop.status === PsychoJS.Status.STARTED) {
      let theseKeys = train_instr_stop.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _train_instr_stop_allKeys = _train_instr_stop_allKeys.concat(theseKeys);
      if (_train_instr_stop_allKeys.length > 0) {
        train_instr_stop.keys = _train_instr_stop_allKeys[_train_instr_stop_allKeys.length - 1].name;  // just the last key pressed
        train_instr_stop.rt = _train_instr_stop_allKeys[_train_instr_stop_allKeys.length - 1].rt;
        train_instr_stop.duration = _train_instr_stop_allKeys[_train_instr_stop_allKeys.length - 1].duration;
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
    train_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function train_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'train_instr' ---
    train_instrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('train_instr.stopped', globalClock.getTime());
    train_instr_stop.stop();
    // the Routine "train_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var maskMaxDurationReached;
var maskMaxDuration;
var maskComponents;
function maskRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'mask' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    maskClock.reset(routineTimer.getTime());
    routineTimer.add(0.500000);
    maskMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('mask.started', globalClock.getTime());
    maskMaxDuration = null
    // keep track of which components have finished
    maskComponents = [];
    maskComponents.push(mask_polygon);
    
    maskComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function maskRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'mask' ---
    // get current time
    t = maskClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *mask_polygon* updates
    if (t >= 0.0 && mask_polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mask_polygon.tStart = t;  // (not accounting for frame time here)
      mask_polygon.frameNStart = frameN;  // exact frame index
      
      mask_polygon.setAutoDraw(true);
    }
    
    
    // if mask_polygon is active this frame...
    if (mask_polygon.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (mask_polygon.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      mask_polygon.tStop = t;  // not accounting for scr refresh
      mask_polygon.frameNStop = frameN;  // exact frame index
      // update status
      mask_polygon.status = PsychoJS.Status.FINISHED;
      mask_polygon.setAutoDraw(false);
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
    maskComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function maskRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'mask' ---
    maskComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('mask.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (maskMaxDurationReached) {
        maskClock.add(maskMaxDuration);
    } else {
        maskClock.add(0.500000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var train_refMaxDurationReached;
var train_refMaxDuration;
var train_refComponents;
function train_refRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'train_ref' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    train_refClock.reset();
    routineTimer.reset();
    train_refMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('train_ref.started', globalClock.getTime());
    train_refMaxDuration = null
    // keep track of which components have finished
    train_refComponents = [];
    train_refComponents.push(train_ref_polygon);
    
    train_refComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function train_refRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'train_ref' ---
    // get current time
    t = train_refClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *train_ref_polygon* updates
    if (t >= 0.0 && train_ref_polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      train_ref_polygon.tStart = t;  // (not accounting for frame time here)
      train_ref_polygon.frameNStart = frameN;  // exact frame index
      
      train_ref_polygon.setAutoDraw(true);
    }
    
    
    // if train_ref_polygon is active this frame...
    if (train_ref_polygon.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + int - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (train_ref_polygon.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      train_ref_polygon.tStop = t;  // not accounting for scr refresh
      train_ref_polygon.frameNStop = frameN;  // exact frame index
      // update status
      train_ref_polygon.status = PsychoJS.Status.FINISHED;
      train_ref_polygon.setAutoDraw(false);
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
    train_refComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function train_refRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'train_ref' ---
    train_refComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('train_ref.stopped', globalClock.getTime());
    // the Routine "train_ref" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var time_startMaxDurationReached;
var _start_reprod_key_allKeys;
var time_startMaxDuration;
var time_startComponents;
function time_startRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'time_start' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    time_startClock.reset();
    routineTimer.reset();
    time_startMaxDurationReached = false;
    // update component parameters for each repeat
    start_reprod_key.keys = undefined;
    start_reprod_key.rt = undefined;
    _start_reprod_key_allKeys = [];
    psychoJS.experiment.addData('time_start.started', globalClock.getTime());
    time_startMaxDuration = null
    // keep track of which components have finished
    time_startComponents = [];
    time_startComponents.push(start_reprod_key);
    
    time_startComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function time_startRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'time_start' ---
    // get current time
    t = time_startClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *start_reprod_key* updates
    if (t >= 0.0 && start_reprod_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      start_reprod_key.tStart = t;  // (not accounting for frame time here)
      start_reprod_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { start_reprod_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { start_reprod_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { start_reprod_key.clearEvents(); });
    }
    
    // if start_reprod_key is active this frame...
    if (start_reprod_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = start_reprod_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _start_reprod_key_allKeys = _start_reprod_key_allKeys.concat(theseKeys);
      if (_start_reprod_key_allKeys.length > 0) {
        start_reprod_key.keys = _start_reprod_key_allKeys[_start_reprod_key_allKeys.length - 1].name;  // just the last key pressed
        start_reprod_key.rt = _start_reprod_key_allKeys[_start_reprod_key_allKeys.length - 1].rt;
        start_reprod_key.duration = _start_reprod_key_allKeys[_start_reprod_key_allKeys.length - 1].duration;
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
    time_startComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function time_startRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'time_start' ---
    time_startComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('time_start.stopped', globalClock.getTime());
    start_reprod_key.stop();
    // the Routine "time_start" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var train_time_ansMaxDurationReached;
var _train_stop_reprod_key_allKeys;
var train_time_ansMaxDuration;
var train_time_ansComponents;
function train_time_ansRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'train_time_ans' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    train_time_ansClock.reset();
    routineTimer.reset();
    train_time_ansMaxDurationReached = false;
    // update component parameters for each repeat
    train_stop_reprod_key.keys = undefined;
    train_stop_reprod_key.rt = undefined;
    _train_stop_reprod_key_allKeys = [];
    psychoJS.experiment.addData('train_time_ans.started', globalClock.getTime());
    train_time_ansMaxDuration = null
    // keep track of which components have finished
    train_time_ansComponents = [];
    train_time_ansComponents.push(train_reprod_polygon);
    train_time_ansComponents.push(train_stop_reprod_key);
    
    train_time_ansComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function train_time_ansRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'train_time_ans' ---
    // get current time
    t = train_time_ansClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *train_reprod_polygon* updates
    if (t >= 0.0 && train_reprod_polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      train_reprod_polygon.tStart = t;  // (not accounting for frame time here)
      train_reprod_polygon.frameNStart = frameN;  // exact frame index
      
      train_reprod_polygon.setAutoDraw(true);
    }
    
    
    // if train_reprod_polygon is active this frame...
    if (train_reprod_polygon.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *train_stop_reprod_key* updates
    if (t >= 0.0 && train_stop_reprod_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      train_stop_reprod_key.tStart = t;  // (not accounting for frame time here)
      train_stop_reprod_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { train_stop_reprod_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { train_stop_reprod_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { train_stop_reprod_key.clearEvents(); });
    }
    
    // if train_stop_reprod_key is active this frame...
    if (train_stop_reprod_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = train_stop_reprod_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _train_stop_reprod_key_allKeys = _train_stop_reprod_key_allKeys.concat(theseKeys);
      if (_train_stop_reprod_key_allKeys.length > 0) {
        train_stop_reprod_key.keys = _train_stop_reprod_key_allKeys[_train_stop_reprod_key_allKeys.length - 1].name;  // just the last key pressed
        train_stop_reprod_key.rt = _train_stop_reprod_key_allKeys[_train_stop_reprod_key_allKeys.length - 1].rt;
        train_stop_reprod_key.duration = _train_stop_reprod_key_allKeys[_train_stop_reprod_key_allKeys.length - 1].duration;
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
    train_time_ansComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function train_time_ansRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'train_time_ans' ---
    train_time_ansComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('train_time_ans.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(train_stop_reprod_key.corr, level);
    }
    psychoJS.experiment.addData('train_stop_reprod_key.keys', train_stop_reprod_key.keys);
    if (typeof train_stop_reprod_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('train_stop_reprod_key.rt', train_stop_reprod_key.rt);
        psychoJS.experiment.addData('train_stop_reprod_key.duration', train_stop_reprod_key.duration);
        routineTimer.reset();
        }
    
    train_stop_reprod_key.stop();
    // the Routine "train_time_ans" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var SOJMaxDurationReached;
var _SOJ_key_allKeys;
var SOJMaxDuration;
var SOJComponents;
function SOJRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'SOJ' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    SOJClock.reset();
    routineTimer.reset();
    SOJMaxDurationReached = false;
    // update component parameters for each repeat
    SOJ_key.keys = undefined;
    SOJ_key.rt = undefined;
    _SOJ_key_allKeys = [];
    psychoJS.experiment.addData('SOJ.started', globalClock.getTime());
    SOJMaxDuration = null
    // keep track of which components have finished
    SOJComponents = [];
    SOJComponents.push(SOJ_text);
    SOJComponents.push(SOJ_key);
    
    SOJComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function SOJRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'SOJ' ---
    // get current time
    t = SOJClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *SOJ_text* updates
    if (t >= 0.0 && SOJ_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      SOJ_text.tStart = t;  // (not accounting for frame time here)
      SOJ_text.frameNStart = frameN;  // exact frame index
      
      SOJ_text.setAutoDraw(true);
    }
    
    
    // if SOJ_text is active this frame...
    if (SOJ_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *SOJ_key* updates
    if (t >= 0.0 && SOJ_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      SOJ_key.tStart = t;  // (not accounting for frame time here)
      SOJ_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { SOJ_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { SOJ_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { SOJ_key.clearEvents(); });
    }
    
    // if SOJ_key is active this frame...
    if (SOJ_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = SOJ_key.getKeys({
        keyList: typeof ['1','2','3','4','5'] === 'string' ? [['1','2','3','4','5']] : ['1','2','3','4','5'], 
        waitRelease: false
      });
      _SOJ_key_allKeys = _SOJ_key_allKeys.concat(theseKeys);
      if (_SOJ_key_allKeys.length > 0) {
        SOJ_key.keys = _SOJ_key_allKeys[_SOJ_key_allKeys.length - 1].name;  // just the last key pressed
        SOJ_key.rt = _SOJ_key_allKeys[_SOJ_key_allKeys.length - 1].rt;
        SOJ_key.duration = _SOJ_key_allKeys[_SOJ_key_allKeys.length - 1].duration;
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
    SOJComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function SOJRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'SOJ' ---
    SOJComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('SOJ.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(SOJ_key.corr, level);
    }
    psychoJS.experiment.addData('SOJ_key.keys', SOJ_key.keys);
    if (typeof SOJ_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('SOJ_key.rt', SOJ_key.rt);
        psychoJS.experiment.addData('SOJ_key.duration', SOJ_key.duration);
        routineTimer.reset();
        }
    
    SOJ_key.stop();
    // the Routine "SOJ" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var control_instrMaxDurationReached;
var _stop_control_instr_allKeys;
var control_instrMaxDuration;
var control_instrComponents;
function control_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'control_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    control_instrClock.reset();
    routineTimer.reset();
    control_instrMaxDurationReached = false;
    // update component parameters for each repeat
    stop_control_instr.keys = undefined;
    stop_control_instr.rt = undefined;
    _stop_control_instr_allKeys = [];
    psychoJS.experiment.addData('control_instr.started', globalClock.getTime());
    control_instrMaxDuration = null
    // keep track of which components have finished
    control_instrComponents = [];
    control_instrComponents.push(control_instr_text);
    control_instrComponents.push(stop_control_instr);
    
    control_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function control_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'control_instr' ---
    // get current time
    t = control_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *control_instr_text* updates
    if (t >= 0.0 && control_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      control_instr_text.tStart = t;  // (not accounting for frame time here)
      control_instr_text.frameNStart = frameN;  // exact frame index
      
      control_instr_text.setAutoDraw(true);
    }
    
    
    // if control_instr_text is active this frame...
    if (control_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *stop_control_instr* updates
    if (t >= 0.0 && stop_control_instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stop_control_instr.tStart = t;  // (not accounting for frame time here)
      stop_control_instr.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { stop_control_instr.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { stop_control_instr.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { stop_control_instr.clearEvents(); });
    }
    
    // if stop_control_instr is active this frame...
    if (stop_control_instr.status === PsychoJS.Status.STARTED) {
      let theseKeys = stop_control_instr.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _stop_control_instr_allKeys = _stop_control_instr_allKeys.concat(theseKeys);
      if (_stop_control_instr_allKeys.length > 0) {
        stop_control_instr.keys = _stop_control_instr_allKeys[_stop_control_instr_allKeys.length - 1].name;  // just the last key pressed
        stop_control_instr.rt = _stop_control_instr_allKeys[_stop_control_instr_allKeys.length - 1].rt;
        stop_control_instr.duration = _stop_control_instr_allKeys[_stop_control_instr_allKeys.length - 1].duration;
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
    control_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function control_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'control_instr' ---
    control_instrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('control_instr.stopped', globalClock.getTime());
    stop_control_instr.stop();
    // the Routine "control_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var ref_contrMaxDurationReached;
var ref_contrMaxDuration;
var ref_contrComponents;
function ref_contrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'ref_contr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    ref_contrClock.reset();
    routineTimer.reset();
    ref_contrMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('ref_contr.started', globalClock.getTime());
    ref_contrMaxDuration = null
    // keep track of which components have finished
    ref_contrComponents = [];
    ref_contrComponents.push(ref_contr_polygon);
    
    ref_contrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function ref_contrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'ref_contr' ---
    // get current time
    t = ref_contrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *ref_contr_polygon* updates
    if (t >= 0.0 && ref_contr_polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      ref_contr_polygon.tStart = t;  // (not accounting for frame time here)
      ref_contr_polygon.frameNStart = frameN;  // exact frame index
      
      ref_contr_polygon.setAutoDraw(true);
    }
    
    
    // if ref_contr_polygon is active this frame...
    if (ref_contr_polygon.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + int - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (ref_contr_polygon.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      ref_contr_polygon.tStop = t;  // not accounting for scr refresh
      ref_contr_polygon.frameNStop = frameN;  // exact frame index
      // update status
      ref_contr_polygon.status = PsychoJS.Status.FINISHED;
      ref_contr_polygon.setAutoDraw(false);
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
    ref_contrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function ref_contrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'ref_contr' ---
    ref_contrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('ref_contr.stopped', globalClock.getTime());
    // the Routine "ref_contr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var time_ans_contrMaxDurationReached;
var _stop_reprod_contr_allKeys;
var time_ans_contrMaxDuration;
var time_ans_contrComponents;
function time_ans_contrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'time_ans_contr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    time_ans_contrClock.reset();
    routineTimer.reset();
    time_ans_contrMaxDurationReached = false;
    // update component parameters for each repeat
    stop_reprod_contr.keys = undefined;
    stop_reprod_contr.rt = undefined;
    _stop_reprod_contr_allKeys = [];
    psychoJS.experiment.addData('time_ans_contr.started', globalClock.getTime());
    time_ans_contrMaxDuration = null
    // keep track of which components have finished
    time_ans_contrComponents = [];
    time_ans_contrComponents.push(reprod_contr_polygon);
    time_ans_contrComponents.push(stop_reprod_contr);
    
    time_ans_contrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function time_ans_contrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'time_ans_contr' ---
    // get current time
    t = time_ans_contrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *reprod_contr_polygon* updates
    if (t >= 0.0 && reprod_contr_polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      reprod_contr_polygon.tStart = t;  // (not accounting for frame time here)
      reprod_contr_polygon.frameNStart = frameN;  // exact frame index
      
      reprod_contr_polygon.setAutoDraw(true);
    }
    
    
    // if reprod_contr_polygon is active this frame...
    if (reprod_contr_polygon.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *stop_reprod_contr* updates
    if (t >= 0.0 && stop_reprod_contr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stop_reprod_contr.tStart = t;  // (not accounting for frame time here)
      stop_reprod_contr.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { stop_reprod_contr.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { stop_reprod_contr.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { stop_reprod_contr.clearEvents(); });
    }
    
    // if stop_reprod_contr is active this frame...
    if (stop_reprod_contr.status === PsychoJS.Status.STARTED) {
      let theseKeys = stop_reprod_contr.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _stop_reprod_contr_allKeys = _stop_reprod_contr_allKeys.concat(theseKeys);
      if (_stop_reprod_contr_allKeys.length > 0) {
        stop_reprod_contr.keys = _stop_reprod_contr_allKeys[_stop_reprod_contr_allKeys.length - 1].name;  // just the last key pressed
        stop_reprod_contr.rt = _stop_reprod_contr_allKeys[_stop_reprod_contr_allKeys.length - 1].rt;
        stop_reprod_contr.duration = _stop_reprod_contr_allKeys[_stop_reprod_contr_allKeys.length - 1].duration;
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
    time_ans_contrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function time_ans_contrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'time_ans_contr' ---
    time_ans_contrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('time_ans_contr.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(stop_reprod_contr.corr, level);
    }
    psychoJS.experiment.addData('stop_reprod_contr.keys', stop_reprod_contr.keys);
    if (typeof stop_reprod_contr.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('stop_reprod_contr.rt', stop_reprod_contr.rt);
        psychoJS.experiment.addData('stop_reprod_contr.duration', stop_reprod_contr.duration);
        routineTimer.reset();
        }
    
    stop_reprod_contr.stop();
    // the Routine "time_ans_contr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var easy_instrMaxDurationReached;
var _stop_easy_instr_allKeys;
var easy_instrMaxDuration;
var easy_instrComponents;
function easy_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'easy_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    easy_instrClock.reset();
    routineTimer.reset();
    easy_instrMaxDurationReached = false;
    // update component parameters for each repeat
    stop_easy_instr.keys = undefined;
    stop_easy_instr.rt = undefined;
    _stop_easy_instr_allKeys = [];
    psychoJS.experiment.addData('easy_instr.started', globalClock.getTime());
    easy_instrMaxDuration = null
    // keep track of which components have finished
    easy_instrComponents = [];
    easy_instrComponents.push(easy_instr_text);
    easy_instrComponents.push(stop_easy_instr);
    
    easy_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function easy_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'easy_instr' ---
    // get current time
    t = easy_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *easy_instr_text* updates
    if (t >= 0.0 && easy_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      easy_instr_text.tStart = t;  // (not accounting for frame time here)
      easy_instr_text.frameNStart = frameN;  // exact frame index
      
      easy_instr_text.setAutoDraw(true);
    }
    
    
    // if easy_instr_text is active this frame...
    if (easy_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *stop_easy_instr* updates
    if (t >= 0.0 && stop_easy_instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stop_easy_instr.tStart = t;  // (not accounting for frame time here)
      stop_easy_instr.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { stop_easy_instr.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { stop_easy_instr.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { stop_easy_instr.clearEvents(); });
    }
    
    // if stop_easy_instr is active this frame...
    if (stop_easy_instr.status === PsychoJS.Status.STARTED) {
      let theseKeys = stop_easy_instr.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _stop_easy_instr_allKeys = _stop_easy_instr_allKeys.concat(theseKeys);
      if (_stop_easy_instr_allKeys.length > 0) {
        stop_easy_instr.keys = _stop_easy_instr_allKeys[_stop_easy_instr_allKeys.length - 1].name;  // just the last key pressed
        stop_easy_instr.rt = _stop_easy_instr_allKeys[_stop_easy_instr_allKeys.length - 1].rt;
        stop_easy_instr.duration = _stop_easy_instr_allKeys[_stop_easy_instr_allKeys.length - 1].duration;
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
    easy_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function easy_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'easy_instr' ---
    easy_instrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('easy_instr.stopped', globalClock.getTime());
    stop_easy_instr.stop();
    // the Routine "easy_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var ref_easyMaxDurationReached;
var ref_easyMaxDuration;
var ref_easyComponents;
function ref_easyRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'ref_easy' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    ref_easyClock.reset();
    routineTimer.reset();
    ref_easyMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('ref_easy.started', globalClock.getTime());
    ref_easyMaxDuration = null
    // keep track of which components have finished
    ref_easyComponents = [];
    ref_easyComponents.push(ref_easy_polygon);
    
    ref_easyComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function ref_easyRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'ref_easy' ---
    // get current time
    t = ref_easyClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *ref_easy_polygon* updates
    if (t >= 0.0 && ref_easy_polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      ref_easy_polygon.tStart = t;  // (not accounting for frame time here)
      ref_easy_polygon.frameNStart = frameN;  // exact frame index
      
      ref_easy_polygon.setAutoDraw(true);
    }
    
    
    // if ref_easy_polygon is active this frame...
    if (ref_easy_polygon.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + int - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (ref_easy_polygon.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      ref_easy_polygon.tStop = t;  // not accounting for scr refresh
      ref_easy_polygon.frameNStop = frameN;  // exact frame index
      // update status
      ref_easy_polygon.status = PsychoJS.Status.FINISHED;
      ref_easy_polygon.setAutoDraw(false);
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
    ref_easyComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function ref_easyRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'ref_easy' ---
    ref_easyComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('ref_easy.stopped', globalClock.getTime());
    // the Routine "ref_easy" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var time_ans_easyMaxDurationReached;
var _stop_reprod_easy_allKeys;
var time_ans_easyMaxDuration;
var time_ans_easyComponents;
function time_ans_easyRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'time_ans_easy' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    time_ans_easyClock.reset();
    routineTimer.reset();
    time_ans_easyMaxDurationReached = false;
    // update component parameters for each repeat
    stop_reprod_easy.keys = undefined;
    stop_reprod_easy.rt = undefined;
    _stop_reprod_easy_allKeys = [];
    psychoJS.experiment.addData('time_ans_easy.started', globalClock.getTime());
    time_ans_easyMaxDuration = null
    // keep track of which components have finished
    time_ans_easyComponents = [];
    time_ans_easyComponents.push(stop_reprod_easy);
    time_ans_easyComponents.push(reprod_easy_polygon);
    
    time_ans_easyComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function time_ans_easyRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'time_ans_easy' ---
    // get current time
    t = time_ans_easyClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *stop_reprod_easy* updates
    if (t >= 0.0 && stop_reprod_easy.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stop_reprod_easy.tStart = t;  // (not accounting for frame time here)
      stop_reprod_easy.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { stop_reprod_easy.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { stop_reprod_easy.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { stop_reprod_easy.clearEvents(); });
    }
    
    // if stop_reprod_easy is active this frame...
    if (stop_reprod_easy.status === PsychoJS.Status.STARTED) {
      let theseKeys = stop_reprod_easy.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _stop_reprod_easy_allKeys = _stop_reprod_easy_allKeys.concat(theseKeys);
      if (_stop_reprod_easy_allKeys.length > 0) {
        stop_reprod_easy.keys = _stop_reprod_easy_allKeys[_stop_reprod_easy_allKeys.length - 1].name;  // just the last key pressed
        stop_reprod_easy.rt = _stop_reprod_easy_allKeys[_stop_reprod_easy_allKeys.length - 1].rt;
        stop_reprod_easy.duration = _stop_reprod_easy_allKeys[_stop_reprod_easy_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *reprod_easy_polygon* updates
    if (t >= 0.0 && reprod_easy_polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      reprod_easy_polygon.tStart = t;  // (not accounting for frame time here)
      reprod_easy_polygon.frameNStart = frameN;  // exact frame index
      
      reprod_easy_polygon.setAutoDraw(true);
    }
    
    
    // if reprod_easy_polygon is active this frame...
    if (reprod_easy_polygon.status === PsychoJS.Status.STARTED) {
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
    time_ans_easyComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function time_ans_easyRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'time_ans_easy' ---
    time_ans_easyComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('time_ans_easy.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(stop_reprod_easy.corr, level);
    }
    psychoJS.experiment.addData('stop_reprod_easy.keys', stop_reprod_easy.keys);
    if (typeof stop_reprod_easy.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('stop_reprod_easy.rt', stop_reprod_easy.rt);
        psychoJS.experiment.addData('stop_reprod_easy.duration', stop_reprod_easy.duration);
        routineTimer.reset();
        }
    
    stop_reprod_easy.stop();
    // the Routine "time_ans_easy" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var hard_instrMaxDurationReached;
var _stop_hard_instr_allKeys;
var hard_instrMaxDuration;
var hard_instrComponents;
function hard_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'hard_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    hard_instrClock.reset();
    routineTimer.reset();
    hard_instrMaxDurationReached = false;
    // update component parameters for each repeat
    stop_hard_instr.keys = undefined;
    stop_hard_instr.rt = undefined;
    _stop_hard_instr_allKeys = [];
    psychoJS.experiment.addData('hard_instr.started', globalClock.getTime());
    hard_instrMaxDuration = null
    // keep track of which components have finished
    hard_instrComponents = [];
    hard_instrComponents.push(hard_instr_text);
    hard_instrComponents.push(stop_hard_instr);
    
    hard_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function hard_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'hard_instr' ---
    // get current time
    t = hard_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *hard_instr_text* updates
    if (t >= 0.0 && hard_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      hard_instr_text.tStart = t;  // (not accounting for frame time here)
      hard_instr_text.frameNStart = frameN;  // exact frame index
      
      hard_instr_text.setAutoDraw(true);
    }
    
    
    // if hard_instr_text is active this frame...
    if (hard_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *stop_hard_instr* updates
    if (t >= 0.0 && stop_hard_instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stop_hard_instr.tStart = t;  // (not accounting for frame time here)
      stop_hard_instr.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { stop_hard_instr.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { stop_hard_instr.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { stop_hard_instr.clearEvents(); });
    }
    
    // if stop_hard_instr is active this frame...
    if (stop_hard_instr.status === PsychoJS.Status.STARTED) {
      let theseKeys = stop_hard_instr.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _stop_hard_instr_allKeys = _stop_hard_instr_allKeys.concat(theseKeys);
      if (_stop_hard_instr_allKeys.length > 0) {
        stop_hard_instr.keys = _stop_hard_instr_allKeys[_stop_hard_instr_allKeys.length - 1].name;  // just the last key pressed
        stop_hard_instr.rt = _stop_hard_instr_allKeys[_stop_hard_instr_allKeys.length - 1].rt;
        stop_hard_instr.duration = _stop_hard_instr_allKeys[_stop_hard_instr_allKeys.length - 1].duration;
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
    hard_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function hard_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'hard_instr' ---
    hard_instrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('hard_instr.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(stop_hard_instr.corr, level);
    }
    psychoJS.experiment.addData('stop_hard_instr.keys', stop_hard_instr.keys);
    if (typeof stop_hard_instr.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('stop_hard_instr.rt', stop_hard_instr.rt);
        psychoJS.experiment.addData('stop_hard_instr.duration', stop_hard_instr.duration);
        routineTimer.reset();
        }
    
    stop_hard_instr.stop();
    // the Routine "hard_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var ref_hardMaxDurationReached;
var ref_hardMaxDuration;
var ref_hardComponents;
function ref_hardRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'ref_hard' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    ref_hardClock.reset();
    routineTimer.reset();
    ref_hardMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('ref_hard.started', globalClock.getTime());
    ref_hardMaxDuration = null
    // keep track of which components have finished
    ref_hardComponents = [];
    ref_hardComponents.push(ref_hard_polygon);
    
    ref_hardComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function ref_hardRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'ref_hard' ---
    // get current time
    t = ref_hardClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *ref_hard_polygon* updates
    if (t >= 0.0 && ref_hard_polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      ref_hard_polygon.tStart = t;  // (not accounting for frame time here)
      ref_hard_polygon.frameNStart = frameN;  // exact frame index
      
      ref_hard_polygon.setAutoDraw(true);
    }
    
    
    // if ref_hard_polygon is active this frame...
    if (ref_hard_polygon.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + int - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (ref_hard_polygon.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      ref_hard_polygon.tStop = t;  // not accounting for scr refresh
      ref_hard_polygon.frameNStop = frameN;  // exact frame index
      // update status
      ref_hard_polygon.status = PsychoJS.Status.FINISHED;
      ref_hard_polygon.setAutoDraw(false);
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
    ref_hardComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function ref_hardRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'ref_hard' ---
    ref_hardComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('ref_hard.stopped', globalClock.getTime());
    // the Routine "ref_hard" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var time_ans_hardMaxDurationReached;
var _stop_reprod_hard_allKeys;
var time_ans_hardMaxDuration;
var time_ans_hardComponents;
function time_ans_hardRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'time_ans_hard' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    time_ans_hardClock.reset();
    routineTimer.reset();
    time_ans_hardMaxDurationReached = false;
    // update component parameters for each repeat
    stop_reprod_hard.keys = undefined;
    stop_reprod_hard.rt = undefined;
    _stop_reprod_hard_allKeys = [];
    psychoJS.experiment.addData('time_ans_hard.started', globalClock.getTime());
    time_ans_hardMaxDuration = null
    // keep track of which components have finished
    time_ans_hardComponents = [];
    time_ans_hardComponents.push(stop_reprod_hard);
    time_ans_hardComponents.push(reprod_hard_polygon);
    
    time_ans_hardComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function time_ans_hardRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'time_ans_hard' ---
    // get current time
    t = time_ans_hardClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *stop_reprod_hard* updates
    if (t >= 0.0 && stop_reprod_hard.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stop_reprod_hard.tStart = t;  // (not accounting for frame time here)
      stop_reprod_hard.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { stop_reprod_hard.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { stop_reprod_hard.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { stop_reprod_hard.clearEvents(); });
    }
    
    // if stop_reprod_hard is active this frame...
    if (stop_reprod_hard.status === PsychoJS.Status.STARTED) {
      let theseKeys = stop_reprod_hard.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _stop_reprod_hard_allKeys = _stop_reprod_hard_allKeys.concat(theseKeys);
      if (_stop_reprod_hard_allKeys.length > 0) {
        stop_reprod_hard.keys = _stop_reprod_hard_allKeys[_stop_reprod_hard_allKeys.length - 1].name;  // just the last key pressed
        stop_reprod_hard.rt = _stop_reprod_hard_allKeys[_stop_reprod_hard_allKeys.length - 1].rt;
        stop_reprod_hard.duration = _stop_reprod_hard_allKeys[_stop_reprod_hard_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *reprod_hard_polygon* updates
    if (t >= 0.0 && reprod_hard_polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      reprod_hard_polygon.tStart = t;  // (not accounting for frame time here)
      reprod_hard_polygon.frameNStart = frameN;  // exact frame index
      
      reprod_hard_polygon.setAutoDraw(true);
    }
    
    
    // if reprod_hard_polygon is active this frame...
    if (reprod_hard_polygon.status === PsychoJS.Status.STARTED) {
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
    time_ans_hardComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function time_ans_hardRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'time_ans_hard' ---
    time_ans_hardComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('time_ans_hard.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(stop_reprod_hard.corr, level);
    }
    psychoJS.experiment.addData('stop_reprod_hard.keys', stop_reprod_hard.keys);
    if (typeof stop_reprod_hard.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('stop_reprod_hard.rt', stop_reprod_hard.rt);
        psychoJS.experiment.addData('stop_reprod_hard.duration', stop_reprod_hard.duration);
        routineTimer.reset();
        }
    
    stop_reprod_hard.stop();
    // the Routine "time_ans_hard" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var byeMaxDurationReached;
var byeMaxDuration;
var byeComponents;
function byeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'bye' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    byeClock.reset(routineTimer.getTime());
    routineTimer.add(4.000000);
    byeMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('bye.started', globalClock.getTime());
    byeMaxDuration = null
    // keep track of which components have finished
    byeComponents = [];
    byeComponents.push(bye_text);
    
    byeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function byeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'bye' ---
    // get current time
    t = byeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *bye_text* updates
    if (t >= 0.0 && bye_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bye_text.tStart = t;  // (not accounting for frame time here)
      bye_text.frameNStart = frameN;  // exact frame index
      
      bye_text.setAutoDraw(true);
    }
    
    
    // if bye_text is active this frame...
    if (bye_text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 4.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (bye_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      bye_text.tStop = t;  // not accounting for scr refresh
      bye_text.frameNStop = frameN;  // exact frame index
      // update status
      bye_text.status = PsychoJS.Status.FINISHED;
      bye_text.setAutoDraw(false);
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
    byeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function byeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'bye' ---
    byeComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('bye.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (byeMaxDurationReached) {
        byeClock.add(byeMaxDuration);
    } else {
        byeClock.add(4.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var onlineMaxDurationReached;
var onlineMaxDuration;
var onlineComponents;
function onlineRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'online' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    onlineClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    onlineMaxDurationReached = false;
    // update component parameters for each repeat
    // Отключаем стандартное сохранение
    psychoJS._saveResults = 0;
    
    // Формируем имя файла
    let filename = psychoJS._experiment._experimentName + '_' + psychoJS._experiment._datetime + '.csv';
    
    // Получаем все данные 
    let dataObj = psychoJS._experiment._trialsData;
    
    // Составляем полный список компонентов
    let allKeys = [];
    dataObj.forEach(trial => {
        Object.keys(trial).forEach(key => {
            if (!allKeys.includes(key)) {
                allKeys.push(key);
            }
        });
    });
    
    // Формируем CSV с заголовками
    let csv = allKeys.join(',') + '\n';
    
    dataObj.forEach(trial => {
        let row = allKeys.map(key => {
            let val = trial[key];
            // если значение undefined, ставим пустую строку
            return val !== undefined ? val : '';
        }).join(',');
        csv += row + '\n';
    });
    
    // Отправляем на OSF через DataPipe
    console.log('Saving data...');
    fetch('https://pipe.jspsych.org/api/data', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: '*/*',
        },
        body: JSON.stringify({
            experimentID: 'Ns4Bhgmk2erW', // меняем на свой ID
            filename: filename,
            data: csv,
        }),
    })
    .then(response => response.json())
    .then(data => {
        console.log('Data saved:', data);
        quitPsychoJS();
    })
    .catch(err => {
        console.error('Error saving data:', err);
        quitPsychoJS();
    });
    
    psychoJS.experiment.addData('online.started', globalClock.getTime());
    onlineMaxDuration = null
    // keep track of which components have finished
    onlineComponents = [];
    onlineComponents.push(online_text);
    
    onlineComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function onlineRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'online' ---
    // get current time
    t = onlineClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *online_text* updates
    if (t >= 0.0 && online_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      online_text.tStart = t;  // (not accounting for frame time here)
      online_text.frameNStart = frameN;  // exact frame index
      
      online_text.setAutoDraw(true);
    }
    
    
    // if online_text is active this frame...
    if (online_text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (online_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      online_text.tStop = t;  // not accounting for scr refresh
      online_text.frameNStop = frameN;  // exact frame index
      // update status
      online_text.status = PsychoJS.Status.FINISHED;
      online_text.setAutoDraw(false);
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
    onlineComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function onlineRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'online' ---
    onlineComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('online.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (onlineMaxDurationReached) {
        onlineClock.add(onlineMaxDuration);
    } else {
        onlineClock.add(1.000000);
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
