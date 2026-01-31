



const PART_KEYS = ["frame", "camera", "controller", "motor", "battery", "propellers"];



const EXPECTED_SELECTIONS = {
  frame: "frame_cinelog_v3",
  camera: "camera_dji_o4_pro",
  controller: "fc_f72",
  motor: "motor_SPEEDX2_1404",
  battery: "battery_lipo_450",
  propellers: "propeller_Gemfan_D63",
};

const FINAL_MODEL = {
  title: "Итоговая модель квадрокоптера",
  model: "assets/quadcopter_explorer.glb",
};

const SPECIAL_FINAL_ASSEMBLIES = [
  {
    model: "assets/final_nazgul5_v3_anycam.glb",
    match: {
      frame: "frame_iFlight_Nazgul5_V3",
    },
  },
  {
    model: "assets/TBS_it.glb",
    match: {
      frame: "frame_TBS_Source_One_V5",
    },
  },
  {
    model: "assets/Cinelog_analog.glb",
    match: {
      frame: "frame_cinelog_v3",
    },
    when: (state) => {
      const cam = (PART_OPTIONS.camera || []).find((x) => x.id === state.camera);
      return cam && cam.specs && cam.specs.video === "analog";
    },
  },
  {
    model: "assets/Cinelogv30.glb",
    match: {
      frame: "frame_cinelog_v3",
    },
  },
  {
    model: "assets/Protek35.glb",
    match: {
      frame: "frame_iFlight_Protek35",
    },
  },
];

const PART_LABELS = {
  frame: "Рама",
  camera: "Камера",
  controller: "Полётный контроллер",
  motor: "Мотор",
  battery: "Аккумулятор",
  propellers: "Пропеллеры",
};


function expectedSummary() {
  return PART_KEYS.map((k) => {
    const opt = (PART_OPTIONS[k] || []).find((x) => x.id === EXPECTED_SELECTIONS[k]);
    const name = opt ? opt.name : EXPECTED_SELECTIONS[k];
    return `${PART_LABELS[k] || k}: ${name}`;
  }).join(" • ");
}

function specialFinalModelFor(state) {
  if (!state) return "";
  for (const entry of SPECIAL_FINAL_ASSEMBLIES) {
    const m = entry.match || {};
    let ok = true;
    for (const k of Object.keys(m)) {
      if (state[k] !== m[k]) {
        ok = false;
        break;
      }
    }
    if (ok && typeof entry.when === "function" && !entry.when(state)) ok = false;
    if (ok) return entry.model;
  }
  return "";
}


const PART_OPTIONS = {
  frame: [
    {
      id: "frame_cinelog_v3",
      name: "GEPRC Cinelog v3",
      price_rub: 8500,
      desc: "Cinelog V3 — компактная cinewhoop-рама под 3-дюймовые пропеллеры, идеально подходит для видеосъёмочных сборок, обеспечивает стабильный и безопасный полёт.",
      model: "assets/frame_cinelogv3.glb",
      specs: {
        category: "frame",
        form_factor: "cinewhoop",
        prop_inch: 3,
        prop_inch_max: 3,
        wheelbase_mm: 128,
        fc_mount_mm: [25.5, 25.5],
        vtx_mount_mm_supported: [[20, 20], [25.5, 25.5]],
        motor_mount_mm: [9, 9],
        camera_mount_width_mm: 20,
        power_connector: "XT30",
        dimensions_mm: { x: 180, y: 38, z: 180 },

        scale_mm_per_unit: 94.281068,
        bbox_units: {
        min: [-0.950594, -0.261536, -0.951007],
        max: [0.950567, 0.261958, 0.958178],
      },
      },

      placement: {
        slot: "root",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "frame_iFlight_Protek35",
      name: "iFlight Protek35",
      price_rub: 9000,
      desc: "iFlight Protek35 — cinewhoop-рама под 3.5-дюймовые пропеллеры, оптимальна для мощных видеосъёмочных сборок, стабильный и безопасный полёт.",
      model: "assets/Protek35_frame.glb",
      specs: {
        category: "frame",
        form_factor: "cinewhoop",
        prop_inch: 3.5,
        prop_inch_max: 3.5,
        wheelbase_mm: 151,
        fc_mount_mm_supported: [[20, 20], [25.5, 25.5]],
        stack_mount_mm_supported: [[20, 20], [25.5, 25.5]],
        motor_mount_mm: [12, 12],
        vtx_mount_mm_supported: [[20, 20], [25.5, 25.5]],
        stack_height_max_mm: 27,
        dimensions_mm: { x: 217, y: 32.5, z: 194 },
        digital_systems_supported: ["Vista", "DJI O3"],

        scale_mm_per_unit: 113.661065,
        bbox_units: {
        min: [-0.950594, -0.261536, -0.951007],
        max: [0.950567, 0.261958, 0.958178],
      },
      },

      placement: {
        slot: "root",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "frame_iFlight_Nazgul5_V3",
      name: "iFlight Nazgul5 V3",
      price_rub: 6500,
      desc: "iFlight Nazgul5 V3 — прочная 5-дюймовая рама для фристайл-сборок, подходит новичкам и опытным пилотам, хорошая ремонтопригодность и место под электронику/цифровые системы.",
      model: "assets/frame_iFlight_Nazgul5_V3.glb",

      specs: {
        category: "frame",
        form_factor: "freestyle",
        geometry: "squashed-x",

        
        prop_inch: 5,
        prop_inch_max: 5.1,
        wheelbase_mm: 245,
        stack_mount_mm_supported: [[30.5, 30.5], [20, 20]],
        vtx_mount_mm_supported: [[30.5, 30.5], [25, 25], [20, 20]],
        motor_mount_mm: [16, 16],
        camera_mount_width_mm: 19,
        digital_systems_supported: ["DJI O3"],

        
        stack_height_max_mm: 21,
        vtx_height_max_mm: 29,
        dimensions_mm: { x: 173, y: 36.5, z: 173 },
        weight_g: 130,

        
        scale_mm_per_unit: 90.316598,
        bbox_units: {
          min: [-0.802401, -0.22127, -0.95777],
          max: [0.80257, 0.190266, 0.957714],
        },
      },

      placement: {
        slot: "root",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "frame_TBS_Source_One_V5",
      name: "TBS Source One V5",
      price_rub: 4500,
      desc: "TBS Source One V5 — универсальная 5-дюймовая рама для фристайл и тренировочных сборок, прочная конструкция и хорошая ремонтопригодность.",
      model: "assets/frame_iFlight_Nazgul5_V3.glb",

      specs: {
        category: "frame",
        form_factor: "freestyle",
        geometry: "wide-stance-x",

        
        prop_inch: 5,
        prop_inch_max: 5.2,
        wheelbase_mm: 226,
        stack_mount_mm_supported: [[30.5, 30.5], [20, 20]],
        vtx_mount_mm_supported: [[20, 20]],
        motor_mount_mm: [16, 16],
        camera_mount_width_mm: 19,

        
        arm_thickness_mm: 6,
        plate_thickness_mm: { top: 2, middle: 2, bottom: 2.5 },
        standoff_height_options_mm: [22, 30],
        weight_g: 123.5,

        
        
        scale_mm_per_unit: 83.428591,
        bbox_units: {
          min: [-0.802401, -0.22127, -0.95777],
          max: [0.80257, 0.190266, 0.957714],
        },
      },

      placement: {
        slot: "root",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "frame_flywoo_explorer_lr4",
      name: "Flywoo Explorer LR4",
      price_rub: 12000,
      desc: "Flywoo Explorer LR4 — лёгкая 4-дюймовая рама для long-range сборок, оптимизирована для дальних полётов, высокой эффективности и стабильности.",
      model: "assets/frame_flywoo_explorer_lr4.glb",

      specs: {
        category: "frame",
        form_factor: "long_range",

        
        prop_inch: 4,
        prop_inch_max: 4,
        wheelbase_mm: 168,
        fc_mount_mm_supported: [[16, 16], [20, 20], [25.5, 25.5]],
        vtx_mount_mm_supported: [[16, 16], [20, 20], [25.5, 25.5]],
        motor_mount_mm_supported: [[9, 9], [12, 12]],
        power_connector: "XT30",
        video_system_support: ["analog", "dji", "walksnail"],

        
        scale_mm_per_unit: 86.360848,
        bbox_units: {
          min: [-0.956934, -0.195272, -0.972551],
          max: [0.957249, 0.181986, 0.972775],
        },
      },

      placement: {
        slot: "root",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },

  ],

  camera: [
    {
      id: "camera_dji_o4_pro",
      name: "DJI O4 Air Unit",
      price_rub: 19000,
      desc: "DJI O4 Air Unit Pro Camera — цифровая FPV-камера для DJI O4, предназначена для видеосъёмочных сборок, обеспечивает высокое качество изображения и низкую задержку.",
      model: "assets/camera_dji_o4_pro.glb",
      specs: {
        category: "camera",
        video: "digital",
        digital_system: "dji",
        variant: "o4_air_unit_pro_camera",

        
        dimensions_mm: { x: 25.55, y: 20, z: 23.3 },
        mount_width_mm: 20,
        form_factor: "micro",
        sensor_inch: "1/1.3",
        record_max: "4K/120fps",
        live_view_max: "1080p/100fps",
        latency_min_ms: 15,

        
        scale_mm_per_unit: 13.333912,
        bbox_units: {
          min: [-0.958063, -0.760649, -0.698689],
          max: [0.958104, 0.760527, 0.698659],
        },
      },

      placement: {
        slot: "camera",
        
        pos: [0, 0.02, 0.12],
        rot: [0, 0, 0],
      },

    },
    {
      id: "camera_RunCam_Nano_3",
      name: "RunCam Nano 3",
      price_rub: 2000,
      desc: "RunCam Nano 3 — аналоговая FPV-камера формата nano, подходит для лёгких и компактных сборок, обеспечивает стабильное изображение и низкую задержку.",
      model: "assets/camera_RunCam_Nano_3.glb",
      specs: {
        category: "camera",
        video: "analog",
        form_factor: "nano",
        mount_width_mm: 14,

        
        sensor: "1/3\" CMOS",
        resolution_tvl: 800,
        signal_system: "NTSC",
        lens: "2.3mm (M6.5)",
        fov_deg: 140,

        
        voltage_v: [3.0, 5.5],
        current_ma_at_5v: 110,

        
        dimensions_mm: { x: 14, y: 14, z: 9 },
        weight_g: 1.1,

        
        scale_mm_per_unit: 12.7311,
        bbox_units: {
          min: [-0.124917, -0.528974, -0.373966],
          max: [ 0.957143,  0.541532,  0.398077],
        },
      },

      placement: {
        slot: "camera",
        pos: [0, 0.02, 0.12],
        rot: [0, 0, 0],
      },
    },
    {
      id: "camera_Foxeer_Predator_5",
      name: "Foxeer Predator 5 Nano",
      price_rub: 2800,
      desc: "Foxeer Predator 5 Nano — аналоговая FPV-камера формата nano для гоночных и фристайл-сборок, высокая резкость, контраст и минимальная задержка.",
      model: "assets/camera_Foxeer_Predator_5.glb",
      specs: {
        category: "camera",
        video: "analog",
        form_factor: "nano",
        mount_width_mm: 14,

        
        sensor: "Sony 1/3\" CMOS",
        resolution_tvl: 1000,
        signal_system: "PAL/NTSC (switchable)",
        wdr: "super",

        
        fov_h_deg: 125,
        fov_d_deg: 155,

        
        voltage_v: [4.5, 20.0],
        current_ma_at_5v: 115,
        current_ma_at_12v: 50,

        
        dimensions_mm: { x: 14, y: 14 },

        
        scale_mm_per_unit: 13.5302,
        bbox_units: {
          min: [-0.517488, -0.513331, -0.581064],
          max: [0.517231, 0.514279, 0.595238],
        },
      },

      placement: {
        slot: "camera",
        pos: [0, 0.02, 0.12],
        rot: [0, 0, 0],
      },
    },
    {
      id: "camera_caddx_ratel_2",
        name: "Caddx Ratel 2",
        price_rub: 3200,
        desc: "Caddx Ratel 2 — аналоговая FPV-камера формата nano, отлично подходит для фристайл и универсальных сборок, обеспечивает чёткое изображение и хорошую работу при низком освещении.",
      model: "assets/camera_Foxeer_Predator_5.glb",
      specs: {
        category: "camera",
        video: "analog",
        form_factor: "nano",
        mount_width_mm: 14,
        variant: "baby_ratel_2",

        
        sensor: "1/1.8\" Starlight HDR",
        resolution_tvl: 1200,
        signal_system: "NTSC/PAL (switchable)",
        aspect_ratio: ["16:9", "4:3"],
        wdr: "super",
        min_illumination_lux: 0.0001,

        
        lens: "1.8mm",

        
        voltage_v: [5.0, 40.0],

        
        dimensions_mm: { x: 14, y: 14, z: 20.5 },
        weight_g: 3.0,

        
        scale_mm_per_unit: 13.5302,
        bbox_units: {
          min: [-0.517488, -0.513331, -0.581064],
          max: [0.517231, 0.514279, 0.595238],
        },
      },

      placement: {
        slot: "camera",
        pos: [0, 0.02, 0.12],
        rot: [0, 0, 0],
      },
    },
    {
      id: "camera_runcam_phoenix_2_nano",
      name: "RunCam Phoenix 2 Nano",
      price_rub: 2500,
      desc: "RunCam Phoenix 2 Nano — аналоговая FPV-камера формата nano, подходит для фристайл и тренировочных сборок, обеспечивает хорошую цветопередачу и низкую задержку.",
      model: "assets/camera_runcam_phoenix_2_nano.glb",

      specs: {
        category: "camera",
        video: "analog",
        form_factor: "nano",
        mount_width_mm: 14,

        
        sensor: '1/2" CMOS',
        resolution_tvl: 1000,
        screen_format: ["4:3", "16:9"],
        signal_system: ["PAL", "NTSC"],
        lens: "2.1mm (M8) FOV155° (4:3)",
        power_v: [5, 36],
        weight_g: 5,
        dimensions_mm: { x: 14, y: 14, z: 22 },

        
        scale_mm_per_unit: 10,
        bbox_units: {
          min: [-0.753984, -0.818952, -0.958522],
          max: [0.754618, 0.818736, 0.958559],
        },
      },

      placement: {
        slot: "camera",
        pos: [0, 0.02, 0.12],
        rot: [0, 0, 0],
      },
    },
  ],

  controller: [
    {
      id: "fc_f72",
      name: "Matek F722",
      price_rub: 5000,
      desc: "Matek F722 — универсальный полётный контроллер на процессоре F7, подходит для фристайл, long-range и cine-сборок, отличается стабильной работой и широкой совместимостью.",
      model: "assets/fc_Matek_F722.glb",

specs: {
  category: "controller",
  form_factor: "30x30",
  stack_mount_mm: 30.5,
        stack_mount_mm_supported: [30.5, 25.5],

  mcu: "STM32F722",
  vbat_cells_max: 6,

  dimensions_mm: { x: 36.0, y: 6.0, z: 36.0 },

  scale_mm_per_unit: 18.673981,
  bbox_units: {
    min: [-0.963852, -0.159553, -0.963361],
    max: [0.963964, 0.159359, 0.96355],
  },
},

placement: {
  slot: "stack",
  pos: [0, 0.01, 0],
  rot: [0, 0, 0],
},
    },
    {
      id: "fc_iFlight_blitz_f7",
      name: "iFlight BLITZ F7",
      price_rub: 7000,
      desc: "iFlight BLITZ F7 — производительный полётный контроллер на процессоре F7, подходит для фристайл и cine-сборок, обеспечивает стабильную работу и поддержку цифровых FPV-систем.",
      model: "assets/fc_iFlight_blitz_f7.glb",
specs: {
  category: "controller",
  form_factor: "30x30",
  stack_mount_mm: 30.5,
        stack_mount_mm_supported: [30.5, 25.5],

  mcu: "STM32F722",
  gyro: "ICM42688",
  barometer: "DPS310",
  osd: "AT7456E",
  blackbox_flash_mb: 32,
  uart_count: 6,
  bec: {
    v5_a: 2.5,
    v9_a: 2.0,
  },
  vbat_cells: [3, 6],
  dimensions_mm: { x: 36.5, y: 7.0, z: 35.0 },

  
  scale_mm_per_unit: 19.049508,
  bbox_units: {
    min: [-0.958007, -0.417679, -0.958077],
    max: [0.958015, 0.402315, 0.957983],
  },
},

placement: {
  slot: "stack",
  pos: [0, 0.01, 0],
  rot: [0, 0, 0],
},
    },
    {
      id: "fc_SpeedyBee_F7_V3",
      name: "SpeedyBee F7 V3",
      price_rub: 6800,
      desc: "SpeedyBee F7 V3 — универсальный полётный контроллер на процессоре F7, подходит для фристайл и cine-сборок, отличается удобной настройкой и широкой совместимостью.",
      model: "assets/fc_iFlight_blitz_f7.glb",
specs: {
  category: "controller",
  form_factor: "30x30",
  stack_mount_mm: 30.5,
        stack_mount_mm_supported: [30.5, 25.5],

  mcu: "STM32F722",
  gyro: "BMI270",
  barometer: "BMP280",
  osd: "AT7456E",
  blackbox_flash_mb: 500,
  uart_count: 5,
  wifi: true,
  ble: true,
  dji_plug: true,
  bec: {
    v5_total_a: 2.0,
    v9_total_a: 4.0,
    v3_3_a: 0.5,
  },
  vbat_cells: [3, 6],
  dimensions_mm: { x: 41.0, y: 8.1, z: 38.0 },

  
  scale_mm_per_unit: 21.398077,
  bbox_units: {
    min: [-0.958007, -0.417679, -0.958077],
    max: [0.958015, 0.402315, 0.957983],
  },
},

placement: {
  slot: "stack",
  pos: [0, 0.01, 0],
  rot: [0, 0, 0],
},
    },
    {
      id: "fc_Diatone_Mamba_F722",
      name: "Diatone Mamba F722",
      price_rub: 5500,
      desc: "Diatone Mamba F722 — надёжный полётный контроллер на процессоре F7, подходит для фристайл и универсальных сборок, отличается стабильностью и хорошим соотношением цены и возможностей.",
      model: "assets/fc_Diatone_Mamba_F722.glb",
      specs: {
        category: "controller",
        form_factor: "30x30",
        stack_mount_mm: 30.5,
        stack_mount_mm_supported: [30.5, 25.5],

        mcu: "F7",
        input_voltage_cells: [3, 4, 5, 6],

        
        dimensions_mm: { x: 38.0, y: 40.5, z: 8.0 },

        
        scale_mm_per_unit: 21.161500,
        bbox_units: {
          min: [-0.958177, -0.25734, -0.931944],
          max: [0.955676, 0.257287, 0.933967],
        },
      },

      placement: {
        slot: "stack",
        pos: [0, 0.01, 0],
        rot: [0, 0, 0],
      }
    },
    {
      id: "fc_Holybro_Kakute_F7",
      name: "Holybro Kakute F7",
      price_rub: 6500,
      desc: "Holybro Kakute F7 — полётный контроллер на процессоре F7, подходит для фристайл, cine и long-range сборок, отличается стабильной работой и высоким качеством исполнения.",
      model: "assets/fc_Holybro_Kakute_F7.glb",
    

      specs: {
        category: "controller",
        form_factor: "30x30",
        stack_mount_mm: 30.5,
        stack_mount_mm_supported: [30.5, 25.5],
        mcu: "STM32F745",
        uart_count: 6,
        osd: true,
        blackbox: "microSD",
        vbat_cells: [3, 6],
        bec: {
          v5_a: 2.0,
          v3_3_a: 0.2,
        },
        dimensions_mm: { x: 35, y: 7, z: 41 },

        
        scale_mm_per_unit: 21.394981,
        bbox_units: {
          min: [-0.958100, -0.141078, -0.815338],
          max: [0.958238, 0.148682, 0.815157],
        },
      },

      placement: {
        slot: "stack",
        pos: [0, 0.01, 0],
        rot: [0, 0, 0],
      }
          },
          {
      id: "fc_speedybee_f405_v4",
      name: "SpeedyBee F405 V4",
      price_rub: 4500,
      desc: "SpeedyBee F405 V4 — универсальный полётный контроллер на процессоре F4, подходит для фристайл и cine-сборок, удобен в настройке и совместим с цифровыми FPV-системами.",
      model: "assets/fc_speedybee_f405_v4.glb",

      specs: {
        category: "controller",
        form_factor: "30x30",
        stack_mount_mm: 30.5,
        stack_mount_mm_supported: [30.5, 25.5],
        mcu: "STM32F405",
        gyro: "ICM42688P",
        osd: true,
        barometer: true,
        blackbox: { type: "flash", size_mb: 16 },
        voltage_cells_max: 6,
        dimensions_mm: { x: 41.6, y: 7.8, z: 39.4 },

        scale_mm_per_unit: 21.710094,
        bbox_units: {
          min: [-0.958089, -0.327183, -0.816583],
          max: [0.95807, 0.32894, 0.816708],
        },
      },

      placement: {
        slot: "stack",
        pos: [0, 0.01, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "fc_matek_h743",
      name: "Matek H743",
      price_rub: 6000,
      desc: "Matek H743 — высокопроизводительный полётный контроллер на процессоре H7, подходит для сложных фристайл, cine и long-range сборок, обеспечивает максимальную стабильность и вычислительную мощность.",
      model: "assets/fc_Matek_F722.glb",

      specs: {
        category: "controller",
        mcu: "H7",
        form_factor: "30x30",
        stack_mount_mm: 30.5,
        stack_mount_mm_supported: [30.5, 25.5],

        
        vbat_cells_max: 8,
        vbat_input_v: [6, 36],

        
        uart_count: 7,
        blackbox: "microSD",

        
        dimensions_mm: { x: 36, y: 5, z: 36 },

        
        scale_mm_per_unit: 18.673982,
        bbox_units: {
          min: [-0.963852, -0.159553, -0.963361],
          max: [0.963964, 0.159359, 0.963550],
        },
      },

      placement: {
        slot: "stack",
        pos: [0, 0.01, 0],
        rot: [0, 0, 0],
      },
    },
  ],

  motor: [
    {
      id: "motor_SPEEDX2_1404",
      name: "GEPRC SPEEDX2 1404",
      price_rub: 1300,
      desc: "GEPRC SPEEDX2 1404 — бесколлекторный мотор для 2–3-дюймовых сборок, подходит для лёгких cinewhoop и фристайла, хорошая тяга и эффективность.",
      model: "assets/motor_SPEEDX2_1404.glb",

      specs: {
        category: "motor",
        stator_mm: "1404",
        kv: null,
        kv_options: [3000, 3850, 4600],

        motor_mount_pattern_mm: [9, 9],
        motor_mount_hole_mm: 2,
        shaft_diameter_mm: 1.5,
        shaft_protruding_length_mm: 4,

        voltage_cells_range: [2, 4],
        prop_inch_range: [2, 4],

        dimensions_mm: { diameter: 18.2, height: 13.8 },
        weight_g: 10.5,

        scale_mm_per_unit: 9.391251,
        bbox_units: {
          min: [-0.645518, -0.561195, -0.968897],
          max: [0.645171, 0.558575, 0.969077],
        },
      },

      placement: {
        slot: "motor",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "motor_2809_kv12",
      name: "T-Motor MN2809 1200KV",
      price_rub: 3800,
      desc: "T-Motor MN2809 1200KV — мощный бесколлекторный мотор для 7–10-дюймовых long-range и cinematic сборок, обеспечивает высокую эффективность и стабильную тягу.",
      model: "assets/motor_c204_2910kv.glb",

      specs: {
        category: "motor",
        stator_mm: "2809",
        kv: 1200,

        motor_mount_pattern_mm: [19, 19],
        motor_mount_hole_mm: 3,
        shaft_diameter_mm: 5,

        voltage_cells_max: 6,
        prop_inch_range: [7, 10],

        
        dimensions_mm: { diameter: 36.0, height: 36.5 },
        weight_g: 71.4,

        
        scale_mm_per_unit: 34.956896,
        bbox_units: {
          min: [-0.515628, -0.810472, -0.515222],
          max: [0.515356, 0.813171, 0.516904],
        },
      },

      placement: {
        slot: "motor",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "motor_bsc_2812",
      name: "iFlight XING 2812",
      price_rub: 4000,
      desc: "iFlight XING 2812 — мощный бесколлекторный мотор для 7–8-дюймовых long-range и cinematic сборок, обеспечивает высокую тягу, эффективность и стабильную работу.",
      model: "assets/motor_bsc_2812.glb",
      specs: {
        category: "motor",
        stator_mm: "2812",
        kv: null,
        motor_mount_pattern_mm: [19, 19],
        motor_mount_hole_mm: 3,
        shaft_diameter_mm: 5,
        voltage_cells_max: 6,
        prop_inch_range: [7, 8],
        weight_g: 77,
        dimensions_mm: { diameter: 33.55, height: 42.8 },

        scale_mm_per_unit: 29.771756,
        bbox_units: {
          min: [-0.954929, -0.563667, -0.458782],
          max: [0.954135, 0.56324, 0.458396],
        },
      },

      placement: {
        slot: "motor",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },

    },
    {
      id: "motor_c204_2910kv",
      name: "EMAX ECO II 2204 2900KV",
      price_rub: 1500,
      desc: "EMAX ECO II 2204 2900KV — бесколлекторный мотор для 4–5-дюймовых фристайл и гоночных сборок, обеспечивает высокую тягу, отзывчивость и надёжность.",
      model: "assets/motor_bsc_2812.glb",
      specs: {
        category: "motor",
        stator_mm: "2204",
        kv: 2900,
        motor_mount_pattern_mm: [16, 16],
        motor_mount_hole_mm: 3,
        shaft_diameter_mm: 5,
        voltage_cells_max: 4,
        prop_inch_range: [3, 5],

        
        data_confidence: "estimated",

        scale_mm_per_unit: 24.403079,
        bbox_units: {
          min: [-0.954929, -0.563667, -0.458782],
          max: [0.954135, 0.56324, 0.458396],
        },
      },

      placement: {
        slot: "motor",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },

    },
    {
      id: "motor_xing2_2207_1855",
      name: "iFlight XING2 2207 1855KV",
      price_rub: 2200,
      desc: "iFlight XING2 2207 1855KV — мощный бесколлекторный мотор для 5-дюймовых фристайл и гоночных сборок, оптимален для 6S, обеспечивает высокую тягу и плавную работу.",
      model: "assets/motor_xing2_2207.glb",

      specs: {
        category: "motor",
        stator_mm: "2207",
        kv: 1855,
        motor_mount_pattern_mm: [16, 16],
        shaft_mm: 5,
        voltage_cells: [4, 6],
        prop_inch_range: [4, 5.5],

        scale_mm_per_unit: 19.618678,
        bbox_units: {
          min: [-0.766444, -0.774817, -0.766891],
          max: [0.767131, 0.77416, 0.766509],
        },
      },

      placement: {
        slot: "motor",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
        index: 0,
      },
    },
    {
      id: "motor_tm_f60pro4_1950",
      name: "T-Motor F60 Pro IV 1950KV",
      price_rub: 3500,
      desc: "T-Motor F60 Pro IV 1950KV — высокопроизводительный бесколлекторный мотор для 5-дюймовых фристайл и гоночных сборок, оптимален для 6S, обеспечивает максимальную тягу и надёжность.",
      model: "assets/motor_SPEEDX2_1404.glb",

      specs: {
        category: "motor",
        stator_mm: "2207.5",
        kv: 1950,

        motor_mount_pattern_mm: [16, 16],
        motor_mount_hole_mm: 3,
        shaft_diameter_mm: 4,

        voltage_cells_range: [4, 6],
        prop_inch_range: [5, 5],

        dimensions_mm: { diameter: 26.8, height: 32.7 },
        weight_g: 33.3,

        scale_mm_per_unit: 16.873292,
        bbox_units: {
          min: [-0.645518, -0.561195, -0.968897],
          max: [0.645171, 0.558575, 0.969077],
        },
      },

      placement: {
        slot: "motor",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
  ],

  battery: [
    {
      id: "battery_lipo_450",
      name: "LiPo 450mAh",
      price_rub: 1300,
      desc: "LiPo 450 mAh — компактный аккумулятор для лёгких FPV-сборок, подходит для 2–3-дюймовых дронов, обеспечивает хорошую отдачу и малый вес.",
      model: "assets/battery_lipo_450.glb",

      specs: {
        category: "battery",
        chemistry: "lipo",

        
        cells: 3,
        voltage_nominal_v: 11.1,
        capacity_mah: 450,
        c_rating: 75,
        c_burst: 150,
        connector: "XT30",
        balance_connector: "JST-XH",

        
        dimensions_mm: { l: 62, w: 17, h: 19 },
        weight_g: 45,

        
        scale_mm_per_unit: 32.380731,
        bbox_units: {
          min: [-0.9568, -0.202059, -0.455507],
          max: [0.957919, 0.202173, 0.454755],
        },
      },

      placement: {
        slot: "battery",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "battery_Tattu_1300 mAh",
      name: "Tattu R-Line 1300 mAh",
      price_rub: 3800,
      desc: "Tattu R-Line 1300 mAh — высокопроизводительный LiPo-аккумулятор для 5-дюймовых фристайл и гоночных FPV-сборок, обеспечивает высокую токоотдачу и стабильное напряжение.",
      model: "assets/battery_Tattu_1300 mAh.glb",
      specs: {
        category: "battery",
        chemistry: "lipo",
        series: "Tattu R-Line",

        
        cells: 6,
        voltage_nominal_v: 22.2,
        capacity_mah: 1300,
        c_rating: 130,
        c_burst: 260,
        connector: "XT60",
        balance_connector: "JST-XHR",

        
        dimensions_mm: { x: 78, y: 38, z: 39 },
        weight_g: 200,

        
        scale_mm_per_unit: 40.722416,
        bbox_units: {
          min: [-0.958105, -0.194041, -0.755568],
          max: [0.957302, 0.189344, 0.749951],
        },
      },

      placement: {
        slot: "battery",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "battery_CNHL_1100",
      name: "CNHL Black Series 1100 mAh",
      price_rub: 2500,
      desc: "CNHL Black Series 1100 mAh — LiPo-аккумулятор для 5-дюймовых фристайл и универсальных FPV-сборок, обеспечивает хорошую токоотдачу, меньший вес и стабильную работу.",
      model: "assets/battery_CNHL_1100.glb",
      specs: {
        category: "battery",
        chemistry: "lipo",
        series: "CNHL Black Series",

        
        cells: 6,
        voltage_nominal_v: 22.2,
        capacity_mah: 1100,
        c_rating: 100,
        c_burst: 200,
        connector: "XT60",
        balance_connector: "JST-XH",

        
        dimensions_mm: { l: 75, w: 39.5, h: 35 },
        weight_g: 211,

        
        scale_mm_per_unit: 39.156989,
        bbox_units: {
          min: [-0.957397, -0.433196, -0.596471],
          max: [0.957970, 0.415888, 0.599592],
        },
      },

      placement: {
        slot: "battery",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "battery_GNB_550",
      name: "GNB LiPo 550 mAh",
      price_rub: 1500,
      desc: "GNB LiPo 550 mAh — компактный аккумулятор для 2–4-дюймовых FPV-сборок, подходит для лёгких cinewhoop и toothpick-дронов, обеспечивает хорошую токоотдачу при умеренном весе.",
      model: "assets/battery_lipo_450.glb",

      specs: {
        category: "battery",
        chemistry: "lipo",
        series: "GNB",

        
        cells: 4,
        voltage_nominal_v: 14.8,
        capacity_mah: 550,
        c_rating: 90,
        c_burst: 180,
        connector: "XT30",
        balance_connector: "JST-XH",

        
        dimensions_mm: { l: 73, w: 18, h: 24 },
        weight_g: 57,

        
        
        scale_mm_per_unit: 38.125699,
        bbox_units: {
          min: [-0.9568, -0.202059, -0.455507],
          max: [0.957919, 0.202173, 0.454755],
        },
      },

      placement: {
        slot: "battery",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "battery_Li-Ion_21700",
      name: "Li-Ion 21700",
      price_rub: 1200,
      desc: "Li-Ion 21700 — цилиндрический аккумулятор для long-...энергоёмкость, длительное время полёта и умеренную токоотдачу.",
      model: "assets/battery_Li-Ion_21700.glb",

      specs: {
        category: "battery",
        chemistry: "liion",
        form_factor: "21700",

        
        cells: 1,
        voltage_nominal_v: 3.6,
        voltage_full_v: 4.2,
        capacity_mah: 5000,

        
        dimensions_mm: { l: 70, d: 21 },

        
        scale_mm_per_unit: 36.533238,
        bbox_units: {
          min: [-0.958003, -0.295413, -0.29649],
          max: [0.958061, 0.295586, 0.296196],
        },
      },

      placement: {
        slot: "battery",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "battery_tattu_4s_850",
      name: "Tattu R-Line 4S 850mAh",
      price_rub: 3000,
      desc: "Tattu R-Line 4S 850 mAh — высокопроизводительный LiPo-аккумулятор для 3–4-дюймовых фристайл и cine FPV-сборок, обеспечивает высокую токоотдачу и стабильное напряжение.",
      model: "assets/battery_CNHL_1100.glb",
      specs: {
        category: "battery",
        chemistry: "lipo",
        series: "Tattu R-Line",

        
        cells: 4,
        voltage_nominal_v: 14.8,
        capacity_mah: 850,
        c_rating: 95,
        c_burst: 190,
        connector: "XT60",
        balance_connector: "JST-XHR",

        
        dimensions_mm: { l: 59.5, w: 30, h: 31.5 },
        weight_g: 108,

        
        
        scale_mm_per_unit: 31.064545,
        bbox_units: {
          min: [-0.957397, -0.433196, -0.596471],
          max: [0.957970, 0.415888, 0.599592],
        },
      },

      placement: {
        slot: "battery",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
  ],

  propellers: [
    {
      id: "propeller_Gemfan_D63",
      name: "Gemfan D63",
      price_rub: 75,
      desc: "Gemfan D63 — трёхлопастные 2.5-дюймовые пропеллеры для cinewhoop и компактных FPV-сборок, обеспечивают плавный полёт и хорошую тягу.",
      model: "assets/propeller_Gemfan_D63.glb",
      specs: {
        category: "propellers",
        diameter_inch: 2.5,
        diameter_mm: 63,
        blades: 3,
        mount: "1.5mm",

        
        scale_mm_per_unit: 32.897023,
        bbox_units: {
          min: [-0.957452, -0.951207, -0.129307],
          max: [0.957614, 0.957197, 0.129366],
        },
      },

      placement: {
        slot: "prop",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
        index: 0,
      },
    },
    {
      id: "propeller_HQProp_3",
      name: "HQProp 3",
      price_rub: 63,
      desc: "HQProp 3″ — лёгкие трёхлопастные 3-дюймовые пропеллеры для микро‑сборок и cinewhoop, дают хороший баланс тяги, управляемости и эффективности.",
      model: "assets/propeller_HQProp.glb",

      specs: {
        category: "propellers",
        diameter_inch: 3.0,
        diameter_mm: 76,
        pitch_inch: 3.0,
        blades: 3,
        mount: "M5",

        scale_mm_per_unit: 39.59756,
        bbox_units: {
          min: [-0.961914, -0.862946, -0.153106],
          max: [0.962447, 0.879455, 0.152932],
        },
      },

      placement: {
        slot: "prop",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "propeller_Gemfan_3_5",
      name: "Gemfan 3.5",
      price_rub: 75,
      desc: "Gemfan 3.5″ — 3.5-дюймовые трёхлопастные пропеллеры для мощных cinewhoop и компактного фристайла: плавная реакция на газ, стабильность и уверенная тяга.",
      model: "assets/propeller_Gemfan_D63.glb",

      specs: {
        category: "propellers",
        diameter_inch: 3.5,
        diameter_mm: 89,
        pitch_inch: 3.5,
        blades: 3,
        mount: "1.5mm",

        data_confidence: "estimated",
        scale_mm_per_unit: 46.055832,
        bbox_units: {
          min: [-0.957452, -0.951207, -0.129307],
          max: [0.957614, 0.957197, 0.129366],
        },
      },

      placement: {
        slot: "prop",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "propeller_HQProp_4",
      name: "HQProp 4",
      price_rub: 88,
      desc: "HQProp 4″ — 4-дюймовые трёхлопастные пропеллеры для быстрых и эффективных 4-дюймовых сборок (крейсер/лонгрейнд и компактный фристайл): хорошая тяга при умеренном потреблении.",
      model: "assets/propeller_HQProp_5.glb",

      specs: {
        category: "propellers",
        diameter_inch: 4.0,
        diameter_mm: 102,
        pitch_inch: 3.5,
        blades: 3,
        mount: "5mm",

        data_confidence: "estimated",
        scale_mm_per_unit: 52.764389,
        bbox_units: {
          min: [-0.962403, -0.963465, -0.064471],
          max: [0.962962, 0.962252, 0.060552],
        },
      },

      placement: {
        slot: "prop",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "propeller_HQProp_5",
      name: "HQProp 5",
      price_rub: 100,
      desc: "HQProp 5″ — прочные пропеллеры для 5-дюймовых фристайл и гоночных FPV-сборок, обеспечивают стабильную тягу, отзывчивость и предсказуемое управление.",
      model: "assets/propeller_HQProp_5.glb",
      specs: {
        category: "propellers",
        diameter_inch: 5.0,
        blades: 3,
        mount: "5mm",

        
        scale_mm_per_unit: 65.955486,
        bbox_units: {
          min: [-0.962403, -0.963465, -0.064471],
          max: [0.962962, 0.962252, 0.060552],
        },
      },

      placement: {
        slot: "prop",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "propeller_gemfan_51466",
      name: "Gemfan 51466",
      price_rub: 113,
      desc: "Gemfan 51466 — 5.1-дюймовые трёхлопастные пропеллеры для фристайл и гоночных FPV-сборок, обеспечивают высокую тягу, контроль и стабильность.",
      model: "assets/propeller_HQProp_5.glb",

      specs: {
        category: "propellers",
        diameter_inch: 5.1,
        pitch_inch: 4.66,
        blades: 3,
        mount: "M5",
        scale_mm_per_unit: 67.274596,
        bbox_units: {
          min: [-0.962403, -0.963465, -0.064471],
          max: [0.962962, 0.962252, 0.060552],
        },
      },

      placement: {
        slot: "prop",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
    {
      id: "propeller_HQProp_5x4.3x3",
      name: "HQProp 5x4.3x3",
      price_rub: 100,
      desc: "HQProp 5×4.3×3 — 5-дюймовые трёхлопастные пропеллеры для фристайл и гоночных FPV-сборок, обеспечивают отличную тягу, контроль и отзывчивость.",
      model: "assets/propeller_HQProp.glb",

      specs: {
        category: "propellers",
        diameter_inch: 5.0,
        pitch_inch: 4.3,
        blades: 3,
        mount: "M5",
        scale_mm_per_unit: 65.995934,
        bbox_units: {
          min: [-0.961914, -0.862946, -0.153106],
          max: [0.962447, 0.879455, 0.152932],
        },
      },

      placement: {
        slot: "prop",
        pos: [0, 0, 0],
        rot: [0, 0, 0],
      },
    },
  ],
};

function qs(el, sel) {
  return el.querySelector(sel);
}

function formatRub(amount) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return '';
  return new Intl.NumberFormat('ru-RU').format(Math.round(amount)) + ' ₽';
}

function getOptionById(key, id) {
  if (!id) return null;
  return (PART_OPTIONS[key] || []).find((x) => x.id === id) || null;
}

function linePrice(key, opt) {
  if (!opt || typeof opt.price_rub !== 'number') return 0;
  if (key === 'motor') return opt.price_rub * 4;
  if (key === 'propellers') return opt.price_rub * 4;
  return opt.price_rub;
}

function optionLabel(key, opt) {
  if (!opt) return '';
  const p = typeof opt.price_rub === 'number' ? opt.price_rub : null;
  if (p == null) return opt.name;
  if (key === 'motor') return `${opt.name} — ${formatRub(p)} / шт`;
  if (key === 'propellers') return `${opt.name} — ${formatRub(p)} / шт`;
  return `${opt.name} — ${formatRub(p)}`;
}

function createModelViewer(src, specs) {
  const mv = document.createElement("model-viewer");
  mv.setAttribute("src", src);
  mv.setAttribute("camera-controls", "");
  mv.setAttribute("auto-rotate", "");
  mv.setAttribute("rotation-per-second", "30deg");
  
  
  mv.setAttribute("environment-image", "neutral");
  mv.setAttribute("tone-mapping", "aces");
  mv.setAttribute("shadow-intensity", "1");
  mv.setAttribute("shadow-softness", "0.8");
  mv.setAttribute("exposure", "1.25");

  
  
  
  if (specs && typeof specs.scale_mm_per_unit === "number") {
    let s = specs.scale_mm_per_unit / 1000;
    if (typeof specs.model_scale === "number") s *= specs.model_scale;
    mv.setAttribute("scale", `${s} ${s} ${s}`);
  }

  mv.style.width = "100%";
  mv.style.height = "220px";
  mv.style.background = "transparent";
  mv.style.display = "block";
  return mv;
}


function setCardDefault(card) {
  const key = card.dataset.key;
  const title = card.dataset.defaultTitle || PART_LABELS[key] || key;
  const desc = card.dataset.defaultDesc || "Выберите вариант из списка ниже.";

  qs(card, ".part-title").textContent = title;
  qs(card, ".part-desc").textContent = desc;

  const priceEl = qs(card, ".part-price");
  if (priceEl) {
    priceEl.textContent = "";
    priceEl.classList.add("is-muted");
  }

  const box = qs(card, ".model-box");
  box.classList.add("is-hidden");
  box.setAttribute("aria-hidden", "true");
  box.innerHTML = "";
}

function setCardSelected(card, opt) {
  qs(card, ".part-title").textContent = opt.name || (card.dataset.defaultTitle || "");
  qs(card, ".part-desc").textContent = opt.desc || "";

  const key = card.dataset.key;
  const priceEl = qs(card, ".part-price");
  if (priceEl) {
    if (typeof opt.price_rub === "number") {
      if (key === "motor") {
        priceEl.innerHTML = "~ " + formatRub(opt.price_rub) + "<span class=\"note\">x4 в сборке</span>";
      } else if (key === "propellers") {
        priceEl.innerHTML = "~ " + formatRub(opt.price_rub) + "<span class=\"note\">x4 в сборке</span>";
      } else {
        priceEl.textContent = "~ " + formatRub(opt.price_rub);
      }
      priceEl.classList.remove("is-muted");
    } else {
      priceEl.textContent = "";
      priceEl.classList.add("is-muted");
    }
  }

  const box = qs(card, ".model-box");
  box.innerHTML = "";

  if (opt.model) {
    box.appendChild(createModelViewer(opt.model, opt.specs));
    box.classList.remove("is-hidden");
    box.setAttribute("aria-hidden", "false");
  } else {
    
    box.classList.add("is-hidden");
    box.setAttribute("aria-hidden", "true");
  }
}

function fillSelect(card) {
  const key = card.dataset.key;
  const select = qs(card, "select.select");
  if (!select) return;

  
  select.innerHTML = "";
  const ph = document.createElement("option");
  ph.value = "";
  ph.textContent = "Выберите вариант";
  select.appendChild(ph);

  const items = PART_OPTIONS[key] || [];
  items.forEach((it) => {
    const o = document.createElement("option");
    o.value = it.id;
    o.textContent = optionLabel(key, it);
    select.appendChild(o);
  });
}

const ENHANCED_SELECTS = new WeakMap();
let OPEN_MENU = null;

function syncEnhancedSelect(select) {
  const ui = ENHANCED_SELECTS.get(select);
  if (ui && typeof ui.sync === "function") ui.sync();
}

function enhanceSelect(select) {
  if (!select || ENHANCED_SELECTS.has(select)) {
    syncEnhancedSelect(select);
    return;
  }

  const wrapper = document.createElement("div");
  wrapper.className = "dk-select";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "dk-select__trigger is-placeholder";
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  trigger.textContent = "Выберите вариант";
  wrapper.appendChild(trigger);

  select.classList.add("is-native-hidden");
  const parent = select.parentNode;
  parent.insertBefore(wrapper, select);
  wrapper.appendChild(select);

  const menu = document.createElement("div");
  menu.className = "dk-select__menu";
  menu.setAttribute("role", "listbox");
  document.body.appendChild(menu);

  const rebuild = () => {
    menu.innerHTML = "";
    Array.from(select.options).forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dk-select__option";
      btn.setAttribute("role", "option");
      btn.dataset.value = opt.value;
      btn.textContent = opt.textContent || "";
      btn.setAttribute("aria-selected", opt.value === select.value ? "true" : "false");
      btn.addEventListener("click", () => {
        if (select.value !== opt.value) {
          select.value = opt.value;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
        close();
      });
      menu.appendChild(btn);
    });
  };

  const place = () => {
    const r = trigger.getBoundingClientRect();
    const width = Math.min(r.width, 520);
    const left = Math.max(12, Math.min(r.left, window.innerWidth - width - 12));
    menu.style.width = width + "px";
    menu.style.left = left + "px";

    const spaceBelow = window.innerHeight - r.bottom - 12;
    const spaceAbove = r.top - 12;
    const preferAbove = spaceBelow < 180 && spaceAbove > spaceBelow;
    const maxH = Math.min(320, Math.max(160, preferAbove ? spaceAbove : spaceBelow));
    menu.style.maxHeight = maxH + "px";

    menu.style.top = Math.max(12, r.bottom + 8) + "px";
    requestAnimationFrame(() => {
      const h = menu.getBoundingClientRect().height;
      if (preferAbove) {
        menu.style.top = Math.max(12, r.top - 8 - h) + "px";
      }
    });
  };

  const open = () => {
    if (OPEN_MENU && OPEN_MENU !== close) OPEN_MENU();
    rebuild();
    menu.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    place();

    const onDown = (e) => {
      const t = e.target;
      if (wrapper.contains(t) || menu.contains(t)) return;
      close();
    };
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    const onScroll = () => close();
    document.addEventListener("mousedown", onDown, true);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("resize", onScroll, true);
    window.addEventListener("scroll", onScroll, true);

    OPEN_MENU = close;

    close._cleanup = () => {
      document.removeEventListener("mousedown", onDown, true);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("resize", onScroll, true);
      window.removeEventListener("scroll", onScroll, true);
    };
  };

  function close() {
    menu.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
    if (typeof close._cleanup === "function") close._cleanup();
    close._cleanup = null;
    if (OPEN_MENU === close) OPEN_MENU = null;
  }

  const sync = () => {
    if (!select.value) {
      trigger.textContent = "Выберите вариант";
      trigger.classList.add("is-placeholder");
    } else {
      const key = wrapper.closest(".part-card") ? wrapper.closest(".part-card").dataset.key : "";
      const opt = key ? getOptionById(key, select.value) : null;
      trigger.textContent = opt ? opt.name : (select.options[select.selectedIndex]?.textContent || "Выберите вариант");
      trigger.classList.remove("is-placeholder");
    }

    if (menu.classList.contains("is-open")) {
      rebuild();
      place();
    }
  };

  trigger.addEventListener("click", () => {
    if (menu.classList.contains("is-open")) close();
    else open();
  });

  select.addEventListener("change", sync);

  ENHANCED_SELECTS.set(select, { wrapper, trigger, menu, sync });
  sync();
}

function getSelection() {
  const state = {};
  document.querySelectorAll(".part-card").forEach((card) => {
    const key = card.dataset.key;
    const select = qs(card, "select.select");
    state[key] = select ? select.value : "";
  });
  return state;
}

function allSelected(state) {
  return PART_KEYS.every((k) => !!state[k]);
}

function isExpectedSelection(state) {
  return PART_KEYS.every((k) => state[k] === EXPECTED_SELECTIONS[k]);
}

function hideFinal() {
  const final = document.getElementById("final");
  if (final) final.style.display = "none";
  const fm = document.querySelector(".final-model");
  if (fm) fm.innerHTML = "";
}





function getOptById(key, id) {
  return (PART_OPTIONS[key] || []).find((x) => x.id === id) || null;
}

function checkCompatibility(state) {
  const issues = []; 

  const frame = getOptById("frame", state.frame)?.specs || null;
  const cam = getOptById("camera", state.camera)?.specs || null;
  const fc = getOptById("controller", state.controller)?.specs || null;
  const motor = getOptById("motor", state.motor)?.specs || null;
  const batt = getOptById("battery", state.battery)?.specs || null;
  const prop = getOptById("propellers", state.propellers)?.specs || null;

  
  if (frame && prop && typeof frame.prop_inch_max === "number" && typeof prop.diameter_inch === "number") {
    if (prop.diameter_inch > frame.prop_inch_max + 0.05) {
      issues.push({
        severity: "error",
        message: `Пропеллеры ${prop.diameter_inch}″ не помещаются в раму (макс. ${frame.prop_inch_max}″).`,
      });
    }
  }

  
  if (motor && prop && Array.isArray(motor.prop_inch_range) && typeof prop.diameter_inch === "number") {
    const [mn, mx] = motor.prop_inch_range;
    if (typeof mn === "number" && prop.diameter_inch < mn - 0.05) {
      issues.push({ severity: "error", message: `Мотор рассчитан на пропы от ${mn}″, выбран ${prop.diameter_inch}″.` });
    }
    if (typeof mx === "number" && prop.diameter_inch > mx + 0.05) {
      issues.push({ severity: "error", message: `Мотор рассчитан на пропы до ${mx}″, выбран ${prop.diameter_inch}″.` });
    }
  }

  
  if (frame && fc) {
    const frameSizes = [];
    const fcSizes = [];

    const pushSize = (arr, v) => {
      if (typeof v === "number" && Number.isFinite(v)) arr.push(v);
    };

    if (Array.isArray(frame.fc_mount_mm) && frame.fc_mount_mm.length === 2) {
      pushSize(frameSizes, frame.fc_mount_mm[0]);
      pushSize(frameSizes, frame.fc_mount_mm[1]);
    }

    const framePairs = [];
    if (Array.isArray(frame.stack_mount_mm_supported)) framePairs.push(...frame.stack_mount_mm_supported);
    if (Array.isArray(frame.fc_mount_mm_supported)) framePairs.push(...frame.fc_mount_mm_supported);

    for (const p of framePairs) {
      if (Array.isArray(p) && p.length >= 2) {
        pushSize(frameSizes, p[0]);
        pushSize(frameSizes, p[1]);
      }
    }

    if (typeof fc.stack_mount_mm === "number") {
      pushSize(fcSizes, fc.stack_mount_mm);
    }

    if (Array.isArray(fc.stack_mount_mm_supported)) {
      for (const v of fc.stack_mount_mm_supported) {
        if (Array.isArray(v) && v.length >= 2) {
          pushSize(fcSizes, v[0]);
          pushSize(fcSizes, v[1]);
        } else {
          pushSize(fcSizes, v);
        }
      }
    }

    let ok = false;
    const tol = 0.2;
    for (const fs of frameSizes) {
      for (const cs of fcSizes) {
        if (Math.abs(fs - cs) < tol) {
          ok = true;
          break;
        }
      }
      if (ok) break;
    }

    if (frameSizes.length && fcSizes.length && !ok) {
      const base = typeof fc.stack_mount_mm === "number" ? fc.stack_mount_mm : "—";
      issues.push({ severity: "error", message: `FC со стаком ${base}×${base} мм не подходит к креплению рамы.` });
    }
  }

  
  if (batt && fc) {
    const cells = typeof batt.cells === "number" ? batt.cells : null;
    const maxCells = typeof fc.vbat_cells_max === "number" ? fc.vbat_cells_max : null;
    if (cells && maxCells && cells > maxCells) {
      issues.push({ severity: "error", message: `Батарея ${cells}S превышает максимум FC (${maxCells}S).` });
    }
  }

  
  if (frame && cam && cam.video) {
    if (Array.isArray(frame.digital_systems_supported) && cam.video === "analog") {
      issues.push({ severity: "warn", message: "Рама ориентирована на цифровую систему, а камера аналоговая. Проверь совместимость по креплению/проводке." });
    }
  }

  return issues;
}

function hasErrors(issues) {
  return issues.some((x) => x.severity === "error");
}

let finalThree = null;
let finalToken = 0;

function ensureFinalThree(container) {
  if (finalThree) return finalThree;

  const canvas = document.createElement("canvas");
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  container.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio || 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 50);
  camera.position.set(0.35, 0.25, 0.35);

  const controls = new THREE.OrbitControls(camera, canvas);
  controls.enableDamping = true;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x222222, 1.1));
  const dir = new THREE.DirectionalLight(0xffffff, 1.0);
  dir.position.set(1, 2, 1);
  scene.add(dir);

  const group = new THREE.Group();
  scene.add(group);

  const resize = () => {
    const w = container.clientWidth || 600;
    const h = container.clientHeight || 340;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  const tick = () => {
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  finalThree = { renderer, scene, camera, controls, group, resize };
  return finalThree;
}

function clearGroup(group) {
  while (group.children.length) group.remove(group.children[0]);
}

function loadGLB(url) {
  return new Promise((resolve, reject) => {
    const loader = new THREE.GLTFLoader();
    loader.load(url, (gltf) => resolve(gltf), undefined, reject);
  });
}

function sceneScaleFromSpecs(specs) {
  if (specs && typeof specs.scale_mm_per_unit === "number") {
    let s = specs.scale_mm_per_unit / 1000;
    if (typeof specs.model_scale === "number") s *= specs.model_scale;
    return s;
  }
  return 1;
}

async function buildFinalAssembly(state, token) {
  const fm = document.querySelector(".final-model");
  if (!fm) return;

  const { group } = ensureFinalThree(fm);
  clearGroup(group);

  const frameOpt = getOptById("frame", state.frame);
  const camOpt = getOptById("camera", state.camera);
  const fcOpt = getOptById("controller", state.controller);
  const motorOpt = getOptById("motor", state.motor);
  const battOpt = getOptById("battery", state.battery);
  const propOpt = getOptById("propellers", state.propellers);

  
  const frameGLTF = await loadGLB(frameOpt.model);
  if (token !== finalToken) return;
  frameGLTF.scene.scale.setScalar(sceneScaleFromSpecs(frameOpt.specs));
  group.add(frameGLTF.scene);

  const wb = frameOpt?.specs?.wheelbase_mm || 210;
  const r = (wb / 2) / Math.sqrt(2) / 1000;

  
  if (motorOpt?.model) {
    const motorGLTF = await loadGLB(motorOpt.model);
    if (token !== finalToken) return;
    const s = sceneScaleFromSpecs(motorOpt.specs);
    const motorPositions = [
      [ r, 0.005,  r],
      [-r, 0.005,  r],
      [-r, 0.005, -r],
      [ r, 0.005, -r],
    ];
    motorPositions.forEach((p) => {
      const c = motorGLTF.scene.clone(true);
      c.scale.setScalar(s);
      c.position.set(p[0], p[1], p[2]);
      group.add(c);
    });
  }

  
  if (propOpt?.model) {
    const propGLTF = await loadGLB(propOpt.model);
    if (token !== finalToken) return;
    const s = sceneScaleFromSpecs(propOpt.specs);
    const y = 0.03;
    const propPositions = [
      [ r, y,  r],
      [-r, y,  r],
      [-r, y, -r],
      [ r, y, -r],
    ];
    propPositions.forEach((p, i) => {
      const c = propGLTF.scene.clone(true);
      c.scale.setScalar(s);
      c.position.set(p[0], p[1], p[2]);
      c.rotation.set(0, (Math.PI / 2) * i, 0);
      group.add(c);
    });
  }

  
  if (camOpt?.model) {
    const g = await loadGLB(camOpt.model);
    if (token !== finalToken) return;
    const s = sceneScaleFromSpecs(camOpt.specs);
    g.scene.scale.setScalar(s);
    const zFront = Math.min(0.12, r * 1.4);
    g.scene.position.set(0, 0.02, zFront);
    group.add(g.scene);
  }

  
  if (fcOpt?.model) {
    const g = await loadGLB(fcOpt.model);
    if (token !== finalToken) return;
    const s = sceneScaleFromSpecs(fcOpt.specs);
    g.scene.scale.setScalar(s);
    g.scene.position.set(0, 0.012, 0);
    group.add(g.scene);
  }

  
  if (battOpt?.model) {
    const g = await loadGLB(battOpt.model);
    if (token !== finalToken) return;
    const s = sceneScaleFromSpecs(battOpt.specs);
    g.scene.scale.setScalar(s);
    g.scene.position.set(0, 0.035, -0.03);
    group.add(g.scene);
  }
}


function renderFinal(state) {
  const final = document.getElementById("final");
  if (!final) return;
  final.style.display = "block";

  const titleEl = final.querySelector(".final-info h3");
  if (titleEl) titleEl.textContent = "Итоговая сборка";

  const issues = checkCompatibility(state);

  const list = document.getElementById("finalList");
  if (list) {
    list.innerHTML = "";
    let total = 0;
    PART_KEYS.forEach((k) => {
      const opt = (PART_OPTIONS[k] || []).find((x) => x.id === state[k]);
      const base = `${PART_LABELS[k] || k}: ${opt ? opt.name : state[k]}`;
      const lp = linePrice(k, opt);

      const li = document.createElement("li");
      if (lp > 0) {
        total += lp;
        if (k === "motor" && opt && typeof opt.price_rub === "number") {
          li.textContent = `${base} — ${formatRub(opt.price_rub)} x4 = ${formatRub(lp)}`;
        } else if (k === "propellers" && opt && typeof opt.price_rub === "number") {
          li.textContent = `${base} — ${formatRub(opt.price_rub)} x4 = ${formatRub(lp)}`;
        } else {
          li.textContent = `${base} — ${formatRub(lp)}`;
        }
      } else {
        li.textContent = base;
      }
      list.appendChild(li);
    });

    const totalEl = document.getElementById("finalTotal");
    if (totalEl) {
      totalEl.textContent = total > 0 ? `Итого: ${formatRub(total)}` : "";
    }

    if (issues.length) {
      const sep = document.createElement("li");
      sep.textContent = "—";
      list.appendChild(sep);
      issues.forEach((it) => {
        const li = document.createElement("li");
        li.textContent = `${it.severity === "error" ? "❌" : "⚠️"} ${it.message}`;
        list.appendChild(li);
      });
    } else {
      const ok = document.createElement("li");
      ok.textContent = "✅ Совместимость: OK";
      list.appendChild(ok);
    }
  }

  const saveBtn = document.getElementById("saveBuild");
  if (saveBtn) {
    const ok = !hasErrors(issues);
    saveBtn.disabled = !ok;
    saveBtn.title = ok ? "" : "Исправьте ошибки совместимости, чтобы сохранить сборку";
  }

  const fm = document.querySelector(".final-model");
  if (!fm) return;

  if (hasErrors(issues)) {
    fm.innerHTML = "";
    const msg = document.createElement("div");
    msg.className = "final-placeholder";
    msg.textContent = "Исправьте ошибки совместимости — тогда появится итоговая 3D‑сборка.";
    fm.appendChild(msg);
    return;
  }

  const specialModel = specialFinalModelFor(state);
  fm.innerHTML = "";

  if (!specialModel) {
    const msg = document.createElement("div");
    msg.className = "final-placeholder";
    msg.textContent = "Для выбранной конфигурации итоговая 3D‑модель пока недоступна.";
    fm.appendChild(msg);
    return;
  }

  const mv = document.createElement("model-viewer");
  mv.setAttribute("src", specialModel);
  mv.setAttribute("camera-controls", "");
  mv.setAttribute("auto-rotate", "");
  mv.setAttribute("shadow-intensity", "0.6");
  mv.setAttribute("exposure", "1");
  mv.style.width = "100%";
  mv.style.height = "260px";
  mv.style.borderRadius = "14px";
  fm.appendChild(mv);
}

function updateCardFromSelect(card) {
  const key = card.dataset.key;
  const select = qs(card, "select.select");
  const id = select ? select.value : "";
  if (!id) return setCardDefault(card);

  const opt = (PART_OPTIONS[key] || []).find((x) => x.id === id);
  if (!opt) return setCardDefault(card);

  setCardSelected(card, opt);
}

async function saveBuildHandler() {
  const state = getSelection();
  if (!allSelected(state)) {
    alert("Заполните все компоненты перед сохранением");
    return;
  }

  const named = {};
  PART_KEYS.forEach((k) => {
    const opt = (PART_OPTIONS[k] || []).find((x) => x.id === state[k]);
    if (opt) named[k] = opt.name;
  });

  
  const issues = checkCompatibility(state);
  if (hasErrors(issues)) {
    alert("Сборка содержит ошибки совместимости. Исправьте их перед сохранением.");
    return;
  }

  
  const finalModel = specialFinalModelFor(state);

  try {
    const res = await fetch("builds.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "save",
        build: {
          title: "Сборка " + new Date().toLocaleString(),
          selections: state,
          names: named,
          final_model: finalModel,
        },
      }),
    });
    const data = await res.json();
    if (res.status === 401) {
      alert("Нужно войти в аккаунт, чтобы сохранять сборки.");
      return;
    }
    if (!res.ok || data.error) {
      alert(data.error || "Не удалось сохранить сборку");
      return;
    }
    alert("Сборка сохранена и привязана к вашему аккаунту.");
  } catch (e) {
    console.error(e);
    alert("Ошибка сети при сохранении");
  }
}

async function applyEditIfAny() {
  const params = new URLSearchParams(window.location.search);
  const editId = params.get("edit");
  if (!editId) return;

  try {
    const res = await fetch("builds.php?id=" + encodeURIComponent(editId));
    const data = await res.json();
    if (!res.ok || !data.item) return;
    const build = data.item;

    document.querySelectorAll(".part-card").forEach((card) => {
      const key = card.dataset.key;
      const select = qs(card, "select.select");
      if (!select) return;
      if (build.selections[key]) {
        select.value = build.selections[key];
        updateCardFromSelect(card);
        syncEnhancedSelect(select);
      } else {
        select.value = "";
        setCardDefault(card);
        syncEnhancedSelect(select);
      }
    });

    const state = getSelection();
    if (allSelected(state)) renderFinal(state);
    else hideFinal();
  } catch (e) {
    console.error("Не удалось загрузить сборку", e);
  }
}

function initConfigurator() {
  document.querySelectorAll(".part-card").forEach((card) => {
    fillSelect(card);
    setCardDefault(card);

    const select = qs(card, "select.select");
    if (select) {
      enhanceSelect(select);
      select.addEventListener("change", () => {
        updateCardFromSelect(card);
        const state = getSelection();
        if (allSelected(state)) renderFinal(state);
        else hideFinal();
      });
    }
  });

  const saveBtn = document.getElementById("saveBuild");
  if (saveBtn) saveBtn.addEventListener("click", saveBuildHandler);

  hideFinal();
  applyEditIfAny();
}

document.addEventListener("DOMContentLoaded", initConfigurator);
