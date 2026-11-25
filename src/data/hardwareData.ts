export type HardwareId = 'hpu' | 'fc' | 'elio' | 'esc';

export interface ImageView {
  label: string;
  src: string;
  contain?: boolean;
}

export interface StackLayer {
  tier: string;
  title: string;
  detail: string;
}

export interface VariantCapabilities {
  processingSpeed: {
    metric: string;
    unit: string;
    summary: string;
    highlights: string[];
  };
  efficiency: {
    metric: string;
    unit: string;
    summary: string;
    highlights: string[];
  };
  softwareStack: {
    metric: string;
    unit: string;
    summary: string;
    highlights?: string[];
    layers: StackLayer[];
  };
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface HardwareVariant {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  containImage?: boolean;
  gallery: ImageView[];
  engineeringNote?: {
    title: string;
    body: string;
  };
  capabilities: VariantCapabilities;
  specs: SpecRow[];
}

export interface HardwareModule {
  id: HardwareId;
  category: string;
  overviewSummary: string;
  defaultVariantId: string;
  variants: HardwareVariant[];
}

export const HARDWARE_MODULES: HardwareModule[] = [
  {
    id: 'hpu',
    category: 'Processing Units',
    overviewSummary:
      'Heterogeneous edge AI compute built for real-time perception, multi-sensor fusion, and onboard autonomy.',
    defaultVariantId: 'core',
    variants: [
      {
        id: 'core',
        tabLabel: 'HPU Core',
        title: 'HPU Core',
        subtitle: 'Hybrid Processing Unit',
        description:
          'High-performance onboard compute for perception, sensor fusion, and autonomous edge AI inference.',
        image: '/assets/hardware/hpu/HPU_Front.jpeg',
        containImage: true,
        gallery: [
          {
            label: 'Board Front',
            src: '/assets/hardware/hpu/HPU_Front.jpeg',
            contain: true,
          },
          {
            label: 'System Overview',
            src: '/assets/hardware/hpu/HPU.png',
            contain: true,
          },
          {
            label: 'Bare PCB Front',
            src: '/assets/hardware/hpu/hpu_without_bom_board_front.jpeg',
            contain: true,
          },
          {
            label: 'Bare PCB Back',
            src: '/assets/hardware/hpu/HPU_without_bom_back.jpeg',
            contain: true,
          },
        ],
        capabilities: {
          processingSpeed: {
            metric: '275',
            unit: 'TOPS INT8',
            summary:
              'Heterogeneous CPU + GPU + NPU pipeline executing concurrent multi-stream vision, VIO/SLAM, and neural inference with deterministic frame latency.',
            highlights: [
              'Dedicated tensor & vision accelerators offload neural workloads from host cores',
              'Quad high-speed MIPI-CSI / FPC camera lanes plus dual GbE & USB 3.2 sensor ingestion',
              'Sub-15 ms end-to-end perception-to-trajectory handoff over MAVLink / DDS',
            ],
          },
          efficiency: {
            metric: 'SWaP',
            unit: '15–30 W envelope',
            summary:
              'Engineered for airborne and mobile robotics Size, Weight, and Power constraints with dynamic voltage and frequency scaling.',
            highlights: [
              'High performance-per-watt compute density eliminates bulky companion PCs',
              'Dynamic power profiles scale clocks between cruise telemetry and peak inference',
              'Integrated passive/active heatsink mount aligned over primary SoC die',
            ],
          },
          softwareStack: {
            metric: 'ANSA OS',
            unit: 'ROS2 · TensorRT',
            summary:
              'Runs Spaceborn ANSA OS and DERYK AI environment interface out of the box with hardware-accelerated inference runtimes.',
            highlights: [],
            layers: [
              {
                tier: 'Autonomy & AI',
                title: 'DERYK AI Platform',
                detail: 'Semantic perception, obstacle avoidance, mission reasoning',
              },
              {
                tier: 'Middleware',
                title: 'ROS 2 Humble · DDS · MAVLink',
                detail: 'Zero-copy IPC to flight controller and payload buses',
              },
              {
                tier: 'Runtime & Acceleration',
                title: 'TensorRT · CUDA · OpenCV',
                detail: 'INT8/FP16 quantized model execution on NPU/GPU',
              },
              {
                tier: 'OS & HAL',
                title: 'ANSA OS (Real-Time Linux)',
                detail: 'Deterministic scheduling, camera/LiDAR/GNSS drivers',
              },
            ],
          },
        },
        specs: [
          { label: 'Architecture', value: 'Heterogeneous compute (CPU + GPU + NPU)' },
          { label: 'Processing Speed', value: 'Up to 275 TOPS (AI Inference)' },
          { label: 'Efficiency', value: 'Optimized for SWaP (Size, Weight, and Power) constraints' },
          { label: 'Software Stack', value: 'ANSA OS, DERYK, ROS 2, TensorRT, CUDA' },
          { label: 'High-Speed I/O', value: '4x FPC camera lanes, Dual RJ45 Ethernet, USB-C, USB 3.0' },
          { label: 'Primary Role', value: 'Sensor fusion, object detection, onboard path planning' },
        ],
      },
      {
        id: 'pro',
        tabLabel: 'HPU Pro',
        title: 'HPU Pro',
        subtitle: 'High-Performance Edge AI',
        description:
          'Enterprise-grade compute module with enhanced TOPS, dual high-speed Ethernet, and ruggedized thermal design.',
        image: '/assets/hardware/hpu/HPU.png',
        containImage: true,
        gallery: [
          {
            label: 'Architecture',
            src: '/assets/hardware/hpu/HPU.png',
            contain: true,
          },
          {
            label: 'Board Front',
            src: '/assets/hardware/hpu/HPU_Front.jpeg',
            contain: true,
          },
          {
            label: 'Bare PCB Back',
            src: '/assets/hardware/hpu/HPU_without_bom_back.jpeg',
            contain: true,
          },
        ],
        capabilities: {
          processingSpeed: {
            metric: '550',
            unit: 'TOPS INT8',
            summary:
              'Dual-accelerator compute architecture built for simultaneous 360-degree stereo depth, LiDAR point-cloud registration, and multi-agent coordination.',
            highlights: [
              'Parallel NPU pipelines support multi-model vision + transformer inference concurrently',
              'Dual 10GbE / high-bandwidth links for uncompressed sensor streams',
              'Hardware-timed synchronization across camera, IMU, LiDAR, and GNSS',
            ],
          },
          efficiency: {
            metric: '92%',
            unit: 'VRM efficiency',
            summary:
              'Industrial-grade multi-phase power delivery and active thermal regulation keep sustained boost clocks stable under heavy fleet loads.',
            highlights: [
              'Wide-input regulated power stage isolates compute noise from avionics rails',
              'Active thermal telemetry throttles gracefully without dropping critical control nodes',
              'Hardware watchdog and isolated power domains for mission-critical uptime',
            ],
          },
          softwareStack: {
            metric: 'ANSA OS',
            unit: 'ROS2 · Edge Impulse',
            summary:
              'Full enterprise autonomy stack supporting containerized fleet payloads, OTA model updates, and deterministic middleware.',
            highlights: [],
            layers: [
              {
                tier: 'Fleet & AI',
                title: 'DERYK Enterprise · Fleet Swarm',
                detail: 'Distributed mapping, multi-vehicle task allocation',
              },
              {
                tier: 'Middleware',
                title: 'ROS 2 · CycloneDDS · uXRCE-DDS',
                detail: 'Deterministic multi-node telemetry and state estimation',
              },
              {
                tier: 'Runtime & Acceleration',
                title: 'TensorRT · CUDA · Edge Impulse',
                detail: 'Hardware-accelerated multi-camera SLAM and segmentation',
              },
              {
                tier: 'OS & HAL',
                title: 'ANSA OS (PREEMPT_RT)',
                detail: 'Isolated real-time partitions and OTA recovery',
              },
            ],
          },
        },
        specs: [
          { label: 'Architecture', value: 'Advanced Heterogeneous compute (CPU + Dual GPU + Dual NPU)' },
          { label: 'Processing Speed', value: 'Up to 550 TOPS (AI Inference)' },
          { label: 'Efficiency', value: 'Active thermal management, industrial-grade power delivery' },
          { label: 'Software Stack', value: 'ANSA OS, DERYK, ROS 2, TensorRT, CUDA, Edge Impulse' },
          { label: 'Primary Role', value: 'Multi-camera perception, complex SLAM, autonomous fleet logic' },
        ],
      },
    ],
  },
  {
    id: 'fc',
    category: 'Flight Controllers',
    overviewSummary:
      'Deterministic STM32F7 & STM32H7 autopilot controllers engineered for ArduPilot, PX4, and ANSA control loops.',
    defaultVariantId: 'sb0',
    variants: [
      {
        id: 'sb0',
        tabLabel: 'ELARA SB0',
        title: 'ELARA SB0',
        subtitle: 'Flight controller',
        description:
          '4-layer STM32F7 flight controller for advanced autonomous drones and research platforms.',
        image: '/assets/hardware/elara/sb0/ELARA_SB0.jpeg_Image_Shared.jpg',
        containImage: true,
        gallery: [
          {
            label: 'Top PCB',
            src: '/assets/hardware/elara/sb0/ELARA_SB0.jpeg_Image_Shared.jpg',
            contain: true,
          },
          {
            label: 'F7 Bench Shot',
            src: '/assets/hardware/elara/sb1/Flight_Controller_F7_.jpeg_Image_Shared.jpg',
            contain: false,
          },
        ],
        capabilities: {
          processingSpeed: {
            metric: '216',
            unit: 'MHz Cortex-M7',
            summary:
              'Single-precision hardware FPU executes 8 kHz PID attitude loops and high-rate IMU filtering with zero jitter.',
            highlights: [
              'STM32F722RET6 core with tight SPI DMA coupling to ICM-42688-P IMU',
              'Dedicated hardware timers for DShot600/1200 bidirectional motor signaling',
              'Simultaneous UART telemetry to companion HPU, GNSS, and RC receiver',
            ],
          },
          efficiency: {
            metric: '8 kHz',
            unit: 'Loop · 4-layer PCB',
            summary:
              'Clean 4-layer ground-plane separation isolates noisy motor-bus transients from analog IMU and barometer rails.',
            highlights: [
              'Compact 30.5 × 30.5 mm mounting footprint minimizes airframe drag and mass',
              'Low quiescent draw extends hover endurance on light research UAVs',
              'Onboard regulated 5V and 3.3V rails with TVS surge protection',
            ],
          },
          softwareStack: {
            metric: 'PX4 / AP',
            unit: 'ArduPilot · Betaflight',
            summary:
              'Compatible with standard open-source autopilot stacks and Spaceborn companion protocols for plug-and-fly integration.',
            highlights: [],
            layers: [
              {
                tier: 'Flight Logic',
                title: 'ArduPilot · PX4 · Betaflight',
                detail: 'Attitude/altitude PID, EKF2/EKF3 state estimation, RTH',
              },
              {
                tier: 'Messaging',
                title: 'MAVLink 2 · uORB · DShot',
                detail: 'High-rate companion HPU link and bidirectional ESC telemetry',
              },
              {
                tier: 'RTOS',
                title: 'ChibiOS / NuttX RTOS',
                detail: 'Deterministic interrupt scheduling and DMA sensor reads',
              },
              {
                tier: 'Silicon HAL',
                title: 'STM32F722RET6 + ICM-42688-P',
                detail: '216 MHz Cortex-M7, 6-axis gyro/accel, USB-C DFU',
              },
            ],
          },
        },
        specs: [
          { label: 'Flagship Model', value: 'ELARA (SB0)' },
          { label: 'Core MCU', value: 'STM32F722RET6' },
          { label: 'Processing Speed', value: '216 MHz ARM Cortex-M7' },
          { label: 'Efficiency', value: 'Low-latency real-time loop (8 kHz)' },
          { label: 'Software Stack', value: 'ArduPilot, PX4, Betaflight' },
          { label: 'Sensor Suite', value: 'ICM-42688-P 6-axis IMU' },
          { label: 'Form Factor', value: 'Compact 30.5 × 30.5 mm' },
        ],
      },
      {
        id: 'sb1',
        tabLabel: 'ELARA SB1',
        title: 'ELARA SB1',
        subtitle: 'Flight Controller (V1)',
        description:
          '6-layer STM32F745 flight controller designed for standard research and commercial drone applications.',
        image: '/assets/hardware/elara/sb1/Flight_Controller_F7_.jpeg_Image_Shared.jpg',
        containImage: false,
        gallery: [
          {
            label: 'Studio View',
            src: '/assets/hardware/elara/sb1/Flight_Controller_F7_.jpeg_Image_Shared.jpg',
          },
          {
            label: 'Wired Bench',
            src: '/assets/hardware/elara/sb1/WhatsApp_Image_2026-08-24_at_5.23.10_PM.jpeg_Image_Shared.jpg',
          },
          {
            label: '6-Layer Layout',
            src: '/assets/hardware/elara/sb1/FC_F7_6_layer_front.jpeg_Image_Shared.jpg',
            contain: true,
          },
        ],
        capabilities: {
          processingSpeed: {
            metric: '216',
            unit: 'MHz · 1 MB Flash',
            summary:
              'Expanded STM32F745VGT6 flash and UART matrix unlock full ArduPilot/PX4 autonomous missions, Lua scripting, and dual-IMU voting.',
            highlights: [
              '1 MB flash accommodates full EKF3 navigation, geofencing, and OSD modules',
              'Dedicated DJI / digital HD VTX plug-and-play JST-GH harness',
              'Expanded 6-layer routing minimizes cross-talk on high-speed SPI/UART buses',
            ],
          },
          efficiency: {
            metric: 'Dual',
            unit: '5V / 9V Buck Rails',
            summary:
              'High-efficiency synchronous step-down regulators power HD video transmitters, GPS modules, and servos without brownouts.',
            highlights: [
              'Independent 5V and 9V filtered BEC outputs protect flight logic from payload spikes',
              '6-layer copper distribution lowers resistive loss and PCB temperature rise',
              'Plug-in JST-GH connectors reduce field harness weight and assembly errors',
            ],
          },
          softwareStack: {
            metric: 'PX4 / AP',
            unit: 'ArduPilot · PX4',
            summary:
              'Full Pixhawk-class HAL compatibility for offboard companion control via HPU or telemetry radios.',
            highlights: [],
            layers: [
              {
                tier: 'Autonomy',
                title: 'ArduPilot · PX4 Mission Stack',
                detail: 'Autonomous waypoints, terrain following, Lua payload scripts',
              },
              {
                tier: 'Middleware',
                title: 'uORB · MAVLink 2',
                detail: 'Multi-UART bridge to HPU, GNSS, RTK, and HD VTX',
              },
              {
                tier: 'RTOS',
                title: 'ChibiOS / NuttX RTOS',
                detail: 'Preemptive real-time threads for IMU fusion and fail-safes',
              },
              {
                tier: 'Silicon HAL',
                title: 'STM32F745VGT6 + Dual IMU',
                detail: '6-layer PCB, barometer, blackbox flash',
              },
            ],
          },
        },
        specs: [
          { label: 'Model', value: 'ELARA (SB1)' },
          { label: 'Core MCU', value: 'STM32F745VGT6 (6-layer PCB)' },
          { label: 'Processing Speed', value: '216 MHz ARM Cortex-M7' },
          { label: 'Efficiency', value: 'Dual buck converters (5V / 9V rails)' },
          { label: 'Software Stack', value: 'ArduPilot, PX4' },
          { label: 'Sensor Suite', value: 'Dual IMU, Barometer, Blackbox Flash' },
          { label: 'Form Factor', value: 'Standard 30.5 × 30.5 mm' },
        ],
      },
      {
        id: 'sb2',
        tabLabel: 'ELARA SB2',
        title: 'ELARA SB2',
        subtitle: 'Flight Controller (Flagship)',
        description:
          'High-performance STM32H7 flight controller with dual buck converters for heavy-lift and enterprise platforms.',
        image: '/assets/hardware/elara/sb2/WhatsApp_Image_2026-09-06_at_1.54.24_AM__1_.jpeg_Image_Shared.jpg',
        containImage: true,
        gallery: [
          {
            label: 'Top Render',
            src: '/assets/hardware/elara/sb2/WhatsApp_Image_2026-09-06_at_1.54.24_AM__1_.jpeg_Image_Shared.jpg',
            contain: true,
          },
          {
            label: 'Bottom Power Stage',
            src: '/assets/hardware/elara/sb2/WhatsApp_Image_2026-09-06_at_1.54.24_AM.jpeg_Image_Shared.jpg',
            contain: true,
          },
          {
            label: 'Trace Routing',
            src: '/assets/hardware/elara/sb2/WhatsApp_Image_2026-09-06_at_1.54.25_AM.jpeg_Image_Shared.jpg',
            contain: true,
          },
        ],
        capabilities: {
          processingSpeed: {
            metric: '480',
            unit: 'MHz Cortex-M7',
            summary:
              'Flagship STM32H743VIH6 doubles clock speed and adds double-precision FPU + 2 MB Flash for complex multi-sensor fusion and harmonic notch filtering.',
            highlights: [
              '480 MHz ARM Cortex-M7 with 1 MB RAM handles high-rate EKF3 + FFT dynamic filtering',
              'Sub-millisecond 8 kHz deterministic control loop with headroom for CAN/FD buses',
              'High-resolution BMP580 barometer + ICM-42688-P IMU over dedicated SPI buses',
            ],
          },
          efficiency: {
            metric: 'Dual BEC',
            unit: 'High-efficiency Buck',
            summary:
              'Enterprise power architecture separates clean 3.3V sensor LDOs from high-current dual buck stages for heavy-lift reliability.',
            highlights: [
              'Dual high-efficiency buck converters handle sustained peripheral and gimbal loads',
              '40 × 40 mm thermal mass dissipates regulator heat cleanly in enclosed airframes',
              'Clean power sequencing prevents brownout resets during high-throttle transients',
            ],
          },
          softwareStack: {
            metric: 'HAL + RTOS',
            unit: 'PX4 · ArduPilot · Betaflight',
            summary:
              'Follows Pixhawk-grade Hardware Abstraction Layer separation so PX4, ArduPilot, and ANSA telemetry run identically across airframes.',
            highlights: [],
            layers: [
              {
                tier: 'Flight & Companion',
                title: 'PX4 · ArduPilot · ANSA Bridge',
                detail: 'Offboard trajectory tracking, RTK precision landing, fleet telemetry',
              },
              {
                tier: 'Middleware',
                title: 'uORB · uXRCE-DDS · MAVLink 2',
                detail: 'Native ROS 2 topic bridging to Spaceborn HPU Core/Pro',
              },
              {
                tier: 'RTOS',
                title: 'NuttX / ChibiOS RTOS',
                detail: 'Hard real-time task scheduling with MPU memory protection',
              },
              {
                tier: 'Silicon HAL',
                title: 'STM32H743VIH6 (480 MHz)',
                detail: 'Custom board HAL, ICM-42688-P, BMP580, dual buck power',
              },
            ],
          },
        },
        specs: [
          {
            label: 'Flagship Model',
            value: 'ELARA (SB2)',
          },
          { label: 'Core MCU', value: 'STM32H743VIH6 high-performance MCU' },
          { label: 'Processing Speed', value: '480 MHz ARM Cortex-M7 (Double-Precision FPU)' },
          { label: 'Efficiency', value: 'Low-latency real-time loop (8 kHz), dual buck converters' },
          { label: 'Software Stack', value: 'ArduPilot, PX4, Betaflight (Custom HAL support)' },
          { label: 'Sensor Suite', value: 'ICM-42688-P 6-axis IMU, BMP580 barometer' },
          { label: 'Form Factor', value: 'Compact 40 × 40 mm' },
        ],
      },
      {
        id: 'anka',
        tabLabel: 'ANKA 50A',
        title: 'ANKA 50A',
        subtitle: 'Power Distribution & 4-in-1 Drive',
        description:
          'Integrated PDB and 50A 4-in-1 ESC designed for high-current autonomous aerial systems.',
        image: '/assets/hardware/esc/50a/ESC_50A.jpeg_Image_Shared.jpg',
        containImage: false,
        gallery: [
          {
            label: 'Top MOSFET Array',
            src: '/assets/hardware/esc/50a/ESC_50A.jpeg_Image_Shared.jpg',
          },
          {
            label: 'Backside Control',
            src: '/assets/hardware/esc/50a/ESC_50A_backside.jpeg_Image_Shared.jpg',
            contain: true,
          },
        ],
        capabilities: {
          processingSpeed: {
            metric: '64',
            unit: 'MHz Cortex-M0+',
            summary:
              'Dedicated STM32G071 commutation controller per phase bank delivers rapid sinusoidal/trapezoidal response under sudden gust loads.',
            highlights: [
              'High-frequency PWM switching eliminates torque ripple and motor resonance',
              'Bidirectional DShot telemetry streams per-motor eRPM back to ELARA FC',
              'Hardware comparator over-current trip reacts in microseconds',
            ],
          },
          efficiency: {
            metric: '>98%',
            unit: 'Power Efficiency',
            summary:
              'Ultra-low RDS(on) MOSFETs and dense ceramic capacitor bank minimize heat and switching loss at 50A continuous per channel.',
            highlights: [
              'Heavy copper PCB planes handle high-current battery buses with minimal voltage drop',
              'Integrated shunt telemetry tracks live pack current and thermal margin',
              'Eliminates external PDB wiring harnesses inside compact 30.5 × 30.5 mm stacks',
            ],
          },
          softwareStack: {
            metric: 'BLHeli_32',
            unit: 'AM32 · DShot Telemetry',
            summary:
              'Configurable directly through flight controller passthrough for motor timing, active braking, and RPM telemetry.',
            highlights: [],
            layers: [
              {
                tier: 'Flight Integration',
                title: 'ELARA FC Passthrough',
                detail: 'In-situ configuration and live RPM/temp/current diagnostics',
              },
              {
                tier: 'Protocol',
                title: 'Bidirectional DShot600 + KISS Tel',
                detail: 'Closed-loop RPM feedback for dynamic notch filtering',
              },
              {
                tier: 'Firmware',
                title: 'BLHeli_32 / AM32',
                detail: 'Sine startup, variable PWM frequency, regenerative braking',
              },
              {
                tier: 'Silicon',
                title: 'STM32G071 (64 MHz)',
                detail: 'Hardware PWM timers, ADC current/temp sensing',
              },
            ],
          },
        },
        specs: [
          { label: 'Model', value: 'ANKA 50A' },
          { label: 'Core MCU', value: 'STM32G071 (ESC control)' },
          { label: 'Processing Speed', value: '64 MHz ARM Cortex-M0+' },
          { label: 'Efficiency', value: '>98% power efficiency, heavy copper stack' },
          { label: 'Software Stack', value: 'BLHeli_32, AM32' },
          { label: 'Sensor Suite', value: 'Real-time Voltage / Current / Temp telemetry' },
          { label: 'Form Factor', value: '30.5 × 30.5 mm PDB' },
        ],
      },
    ],
  },
  {
    id: 'elio',
    category: 'Dual-MCU AI Boards',
    overviewSummary:
      'Dual-MCU edge AI board pairing ESP32-S3 wireless vector acceleration with RP2350B deterministic PIO & display output.',
    defaultVariantId: 'standard',
    variants: [
      {
        id: 'standard',
        tabLabel: 'SB ELIO',
        title: 'SB ELIO',
        subtitle: 'Emergent Logic Intelligence Operator',
        description:
          'Dual-MCU AI development board pairing ESP32-S3 wireless module with an RP2350-family microcontroller.',
        image: '/assets/hardware/elio/ESP32_and_RP2350_Development_Board.png',
        containImage: true,
        gallery: [
          {
            label: '3D Isometric',
            src: '/assets/hardware/elio/ESP32_and_RP2350_Development_Board.png',
            contain: true,
          },
          {
            label: 'Full Architecture',
            src: '/assets/hardware/elio/WhatsApp_Image_2026-10-15_at_12.57.19_AM.jpeg',
            contain: true,
          },
          {
            label: 'Pinout & Specs',
            src: '/assets/hardware/elio/WhatsApp_Image_2026-10-1_at_12.57.19_AM.jpeg',
            contain: true,
          },
        ],
        engineeringNote: {
          title: 'Engineering Note (S-01)',
          body: 'Reference guide proposes RP2354A (30 GPIO, 2 MB flash), while board silkscreen and hardware spec use RP2350B (48 GPIO, FFC display expansion). Confirm final BOM revision before volume assembly.',
        },
        capabilities: {
          processingSpeed: {
            metric: '240 + 150',
            unit: 'MHz Dual-MCU',
            summary:
              'Asymmetric dual-MCU split pairs ESP32-S3 vector AI instructions (ESP-NN) and Wi-Fi/BLE with RP2350B dual Cortex-M33 cores and 12 programmable PIO state machines.',
            highlights: [
              'ESP32-S3 Xtensa LX7 (240 MHz) with SIMD vector extensions accelerates TFLite & audio/vision TinyML',
              'RP2350B Dual Arm Cortex-M33 (150 MHz) drives deterministic PIO, HSTX HDMI output, and 48 GPIO',
              'Dual independent USB-C ports allow simultaneous flashing & debugging of both MCUs',
            ],
          },
          efficiency: {
            metric: 'ULP',
            unit: 'Deep-Sleep + TinyML',
            summary:
              'Inspired by Espressif low-power silicon design: run continuous TinyML sensor polling without an NPU while keeping wireless radios gated until needed.',
            highlights: [
              'ESP32-S3 ULP co-processor monitors wake triggers in micro-amp deep-sleep states',
              'Task partitioning lets RP2350 handle deterministic I/O while ESP32-S3 sleeps between uplinks',
              'On-board FFC bottom expansion eliminates external adapter shields and wiring clutter',
            ],
          },
          softwareStack: {
            metric: 'ESP-IDF',
            unit: 'Pico SDK · TFLite · MicroPython',
            summary:
              'Bridges Espressif ESP-IDF / FreeRTOS SMP with Raspberry Pi Pico SDK and TensorFlow Lite Micro across two independent toolchains.',
            highlights: [],
            layers: [
              {
                tier: 'Edge AI & HMI',
                title: 'ESP-NN · TFLite Micro · HSTX HDMI',
                detail: 'Keyword spotting, anomaly detection, live GUI rendering',
              },
              {
                tier: 'Connectivity & I/O',
                title: 'Wi-Fi 2.4 GHz · BLE 5 LE · PIO',
                detail: 'LwIP/MQTT telemetry plus custom PIO timing protocols',
              },
              {
                tier: 'RTOS & SDK',
                title: 'ESP-IDF (FreeRTOS) + Pico SDK',
                detail: 'Dual-core SMP on Xtensa LX7 and Arm Cortex-M33',
              },
              {
                tier: 'Dual Silicon',
                title: 'ESP32-S3-WROOM-1 + RP2350B',
                detail: '8 MB Flash, 8 MB PSRAM, dual USB-C, bottom FFC headers',
              },
            ],
          },
        },
        specs: [
          { label: 'Primary MCU', value: 'ESP32-S3-WROOM-1-N8R8 (8 MB Flash, 8 MB PSRAM)' },
          { label: 'Secondary MCU', value: 'RP2350B (48 GPIO) / RP2354A (BOM verification)' },
          { label: 'Processing Speed', value: 'ESP32-S3: Dual-core 240 MHz · RP2350: Dual-core 150 MHz' },
          { label: 'Efficiency', value: 'Ultra-low power ULP sleep states, TinyML without NPU' },
          { label: 'Software Stack', value: 'ESP-IDF (FreeRTOS), Raspberry Pi Pico SDK, MicroPython, TFLite' },
          { label: 'Wireless', value: '2.4 GHz Wi-Fi (802.11 b/g/n) & Bluetooth 5 LE' },
          {
            label: 'USB Topology',
            value: 'Two independent USB-C ports (ESP32-S3 OTG + RP2350)',
          },
        ],
      },
      {
        id: 'pro',
        tabLabel: 'ELIO PRO',
        title: 'ELIO PRO',
        subtitle: 'High-Performance AI Board',
        description:
          'Enhanced dual-MCU platform with expanded 16 MB flash, dual-band Wi-Fi, and dedicated USB-PD circuitry.',
        image: '/assets/hardware/elio/WhatsApp_Image_2026-10-15_at_12.57.19_AM.jpeg',
        containImage: true,
        gallery: [
          {
            label: 'Architecture Sheet',
            src: '/assets/hardware/elio/WhatsApp_Image_2026-10-15_at_12.57.19_AM.jpeg',
            contain: true,
          },
          {
            label: '3D Isometric',
            src: '/assets/hardware/elio/ESP32_and_RP2350_Development_Board.png',
            contain: true,
          },
        ],
        capabilities: {
          processingSpeed: {
            metric: '240 + 150',
            unit: 'MHz · 16 MB Flash',
            summary:
              'Doubled onboard flash and high-speed PSRAM accommodate larger quantized neural networks, frame buffers, and concurrent dual-MCU workloads.',
            highlights: [
              '16 MB Flash + 8 MB Octal PSRAM stores multi-model TinyML weights and UI assets',
              'RP2350B full 48 GPIO + 8 ADC channels with HSTX HDMI display output',
              'Dedicated inter-chip high-speed SPI/UART bridge for zero-bottleneck co-processing',
            ],
          },
          efficiency: {
            metric: 'USB-PD',
            unit: 'Negotiated Power Rails',
            summary:
              'Integrated USB Power Delivery negotiation and synchronized buck stages power external displays, sensors, and actuators cleanly.',
            highlights: [
              'USB-PD controller negotiates higher power budgets for actuators and HDMI panels',
              'Fine-grained clock gating across idle peripherals minimizes standby draw',
              'Clean dual-rail regulation prevents Wi-Fi TX bursts from disturbing ADC reads',
            ],
          },
          softwareStack: {
            metric: 'Full SDK',
            unit: 'ESP-IDF · Pico · TFLite',
            summary:
              'Production-ready stack with OTA wireless firmware updates, Matter/MQTT telemetry, and hardware cryptographic acceleration.',
            highlights: [],
            layers: [
              {
                tier: 'AI & HMI',
                title: 'TFLite Micro · ESP-NN · LVGL HDMI',
                detail: 'Edge vision/audio inference paired with 60 fps display GUIs',
              },
              {
                tier: 'Security & Comms',
                title: 'TLS · Secure Boot · Dual-Band Wi-Fi',
                detail: 'Hardware AES/SHA/RSA crypto offload for cloud telemetry',
              },
              {
                tier: 'RTOS & SDK',
                title: 'ESP-IDF (FreeRTOS) + Pico SDK',
                detail: 'C/C++, MicroPython, and CircuitPython rapid prototyping',
              },
              {
                tier: 'Dual Silicon',
                title: 'ESP32-S3-N16R8 + RP2350B',
                detail: '16 MB Flash, 8 MB PSRAM, USB-PD dual Type-C, FFC expansion',
              },
            ],
          },
        },
        specs: [
          { label: 'Primary MCU', value: 'ESP32-S3-WROOM-1-N16R8 (16 MB Flash, 8 MB PSRAM)' },
          { label: 'Secondary MCU', value: 'RP2350B (48 GPIO, 8 analog inputs, HSTX HDMI)' },
          { label: 'Processing Speed', value: 'ESP32-S3: Dual-core 240 MHz · RP2350: Dual-core 150 MHz' },
          { label: 'Efficiency', value: 'Optimized power delivery, USB-PD support, ULP sleep' },
          { label: 'Software Stack', value: 'ESP-IDF, Pico SDK, MicroPython, TensorFlow Lite' },
          { label: 'Wireless', value: 'Dual-band 2.4/5 GHz Wi-Fi & Bluetooth 5 LE' },
          { label: 'USB Topology', value: 'Two independent USB-C ports with Power Delivery' },
        ],
      },
    ],
  },
  {
    id: 'esc',
    category: 'Speed Controllers',
    overviewSummary:
      'High-efficiency brushless motor drive delivering >98% conversion efficiency and continuous RPM/thermal telemetry.',
    defaultVariantId: '4in1',
    variants: [
      {
        id: '4in1',
        tabLabel: 'ESC 4IN1',
        title: 'ESC 4IN1',
        subtitle: '4-in-1 Electronic Speed Controller',
        description:
          'Intelligent power delivery with continuous telemetry (RPM, voltage, current, temp) for robotic platforms.',
        image: '/assets/hardware/esc/Electronic_circuit_board_reveal_202607162227.mp4_Video_Shared.jpg',
        containImage: false,
        gallery: [
          {
            label: 'Field Render',
            src: '/assets/hardware/esc/Electronic_circuit_board_reveal_202607162227.mp4_Video_Shared.jpg',
          },
          {
            label: 'Power Stage',
            src: '/assets/hardware/esc/50a/ESC_50A.jpeg_Image_Shared.jpg',
          },
          {
            label: 'Backside Drivers',
            src: '/assets/hardware/esc/50a/ESC_50A_backside.jpeg_Image_Shared.jpg',
            contain: true,
          },
        ],
        capabilities: {
          processingSpeed: {
            metric: '48',
            unit: 'MHz 32-bit MCU × 4',
            summary:
              'Dedicated 32-bit ARM Cortex-M0 commutation controller per motor channel tracks rapid throttle transitions and bidirectional eRPM telemetry.',
            highlights: [
              'Four independent gate-drive loops execute sub-microsecond dead-time control',
              'DShot600 + bidirectional telemetry feeds live RPM directly to flight controller filters',
              'Instantaneous phase-current sensing prevents desync on high-KV propulsion',
            ],
          },
          efficiency: {
            metric: '>98%',
            unit: 'Drive Efficiency',
            summary:
              'High-density ceramic capacitor array and low-RDS(on) MOSFET banks reduce switching losses and keep thermal rise low under sustained hover.',
            highlights: [
              'Ultra-low thermal dissipation extends battery flight time and reliability',
              'Integrated 0.1 mΩ precision shunt measures pack current without external sensors',
              'Hardware over-current, thermal, and under-voltage fault protection',
            ],
          },
          softwareStack: {
            metric: 'AM32',
            unit: 'BLHeli_32 · FC Telemetry',
            summary:
              'Open-source AM32 and BLHeli_32 firmware stacks allow full parameter tuning, sine-wave startup, and predictive maintenance logging via ELARA FC.',
            highlights: [],
            layers: [
              {
                tier: 'System Telemetry',
                title: 'ANSA / ELARA Diagnostics',
                detail: 'Continuous RPM, current, voltage, and thermal fault logging',
              },
              {
                tier: 'Control Link',
                title: 'Bidirectional DShot · KISS Tel',
                detail: 'Closed-loop motor RPM feedback at flight loop frequency',
              },
              {
                tier: 'Motor Firmware',
                title: 'AM32 · BLHeli_32',
                detail: 'Configurable timing, active braking, variable PWM frequency',
              },
              {
                tier: 'Power Silicon',
                title: '32-bit ARM Cortex-M0 + MOSFETs',
                detail: '4× independent motor bridges, precision shunt, ceramic bank',
              },
            ],
          },
        },
        specs: [
          { label: 'Primary Role', value: 'Integrated 4-motor power management' },
          { label: 'Processing Speed', value: '32-bit ARM Cortex-M0 MCU (48 MHz per channel)' },
          { label: 'Efficiency', value: '>98% motor drive efficiency, low thermal dissipation' },
          { label: 'Software Stack', value: 'BLHeli_32, AM32 (Configurable via FC)' },
          { label: 'Telemetry', value: 'Real-time RPM, voltage, current, temp, faults' },
          { label: 'Protection', value: 'Over-current, thermal, voltage monitoring' },
        ],
      },
      {
        id: 'single',
        tabLabel: 'ESC SINGLE',
        title: 'ESC SINGLE',
        subtitle: 'Single Motor Controller',
        description:
          'Compact, high-efficiency single motor drive designed for modular robotic joints and heavy-lift propulsion.',
        image: '/assets/hardware/esc/50a/ESC_50A_backside.jpeg_Image_Shared.jpg',
        containImage: true,
        gallery: [
          {
            label: 'Driver Layout',
            src: '/assets/hardware/esc/50a/ESC_50A_backside.jpeg_Image_Shared.jpg',
            contain: true,
          },
          {
            label: 'Top Power Stage',
            src: '/assets/hardware/esc/50a/ESC_50A.jpeg_Image_Shared.jpg',
          },
        ],
        capabilities: {
          processingSpeed: {
            metric: '64',
            unit: 'MHz Cortex-M0+',
            summary:
              'Higher-clock 32-bit Cortex-M0+ controller supports field-oriented torque smoothness, active braking, and high-pole-count heavy-lift motors.',
            highlights: [
              '64 MHz core supports sinusoidal startup and high electrical RPM limits',
              'Rapid active braking stabilizes large-diameter carbon propellers in wind gusts',
              'Extended telemetry bus streams per-arm diagnostics to central flight stack',
            ],
          },
          efficiency: {
            metric: '>99%',
            unit: 'Peak Efficiency',
            summary:
              'Isolated single-arm placement locates power switching directly at the motor mount, slashing DC bus inductance and copper weight.',
            highlights: [
              'Ceramic filter bank damps voltage spikes right at the motor phase leads',
              'Arm-mounted airflow provides natural convective cooling during forward flight',
              'Hardware-enforced thermal shutdown protects windings and FETs',
            ],
          },
          softwareStack: {
            metric: 'AM32',
            unit: 'Open-Source Firmware',
            summary:
              'Open-source AM32 / BLHeli_32 firmware configurable over single-wire FC passthrough or UAVCAN/DroneCAN adapters.',
            highlights: [],
            layers: [
              {
                tier: 'Diagnostics',
                title: 'Predictive Health Telemetry',
                detail: 'Per-actuator thermal trends, current draw, stall detection',
              },
              {
                tier: 'Control Link',
                title: 'Bidirectional DShot · PWM',
                detail: 'Deterministic torque/speed setpoint & RPM feedback',
              },
              {
                tier: 'Motor Firmware',
                title: 'AM32 (Open-Source) · BLHeli_32',
                detail: 'Regenerative braking, sine mode, custom ramp profiles',
              },
              {
                tier: 'Power Silicon',
                title: '32-bit Cortex-M0+ (64 MHz)',
                detail: 'Low-inductance ceramic array, hardware over-current trip',
              },
            ],
          },
        },
        specs: [
          { label: 'Primary Role', value: 'High-power single motor drive' },
          { label: 'Processing Speed', value: '32-bit ARM Cortex-M0+ (64 MHz)' },
          { label: 'Efficiency', value: '>99% efficiency, ceramic capacitors' },
          { label: 'Software Stack', value: 'BLHeli_32, AM32 (Open-source firmware)' },
          { label: 'Telemetry', value: 'Extended RPM, voltage, current, temp, active braking' },
          { label: 'Protection', value: 'Hardware over-current, thermal shutdown' },
        ],
      },
    ],
  },
];
