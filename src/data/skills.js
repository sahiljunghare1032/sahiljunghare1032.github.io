// "projects" lists where each skill was used. The site links to them as evidence.
export const skills = [
  { group: 'Microcontrollers', icon: 'cpu', items: [
    ['ESP32', ['driveguard', 'cotton-picking-robot', 'ps4-stm32-uart']], ['ESP32-CAM', ['cotton-picking-robot']],
    ['STM32F4', ['stm32-robotics-controller']], ['STM32G4', ['ps4-stm32-uart']],
    ['Raspberry Pi Pico', ['digital-oscilloscope']], ['Raspberry Pi 4B', ['digital-notice-board']]] },
  { group: 'PCB design', icon: 'board', items: [
    ['KiCad', ['i2c-to-spi', 'digital-oscilloscope']], ['EasyEDA', []],
    ['Two-layer layout and stack-up', ['i2c-to-spi']], ['Design rule checks', ['i2c-to-spi']]] },
  { group: 'Programming', icon: 'code', items: [
    ['C', ['ps4-stm32-uart']], ['C++', ['digital-oscilloscope', 'driveguard']], ['Python', ['driveguard', 'digital-notice-board']],
    ['Flask', ['digital-notice-board']], ['OpenCV', ['driveguard']]] },
  { group: 'Communication protocols', icon: 'cable', items: [
    ['I²C', ['i2c-to-spi']], ['SPI', ['i2c-to-spi', 'digital-oscilloscope']], ['UART', ['ps4-stm32-uart', 'driveguard']],
    ['USB CDC', ['ps4-stm32-uart']], ['Wi-Fi and TCP', ['driveguard', 'cotton-picking-robot']]] },
  { group: 'Hardware development', icon: 'wrench', items: [
    ['Soldering and assembly', ['digital-oscilloscope', 'driveguard']], ['Op-amp signal conditioning', ['digital-oscilloscope']],
    ['Motor drivers', ['driveguard', 'stm32-robotics-controller']], ['LDO and buck power supplies', ['i2c-to-spi', 'driveguard']],
    ['Bench testing', ['driveguard']]] },
  { group: 'Development tools', icon: 'settings', items: [
    ['STM32CubeIDE', ['ps4-stm32-uart']], ['Arduino IDE', ['digital-oscilloscope', 'driveguard']], ['Git and GitHub', []]] },
  { group: 'Operating systems', icon: 'terminal', items: [
    ['Debian Linux', ['digital-notice-board']], ['Windows', ['driveguard']]] },
]
