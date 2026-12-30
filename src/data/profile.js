// Your personal details. Leave a value as '' if you do not have it yet:
// it is hidden on the live site and shown as "To be added" in development.
export const profile = {
  name: 'Sahil Junghare',
  role: 'Electronics and Telecommunication Engineer',
  headline: 'Building the hardware behind ideas.',
  subtitle: 'Embedded Systems. Robotics. Electronics.',
  intro:
    'Final-year B.Tech student in Electronics and Telecommunication. I design circuits and PCBs, solder and test them, and write the firmware that runs on them.',
  email: 'sahiljunghare10326@gmail.com',
  github: 'https://github.com/sahiljunghare1032',
  linkedin: '',
  resume: 'documents/Sahil_Junghare_Resume.pdf', // put the PDF in public/documents and write: 'documents/Sahil_Junghare_Resume.pdf'
  siteUrl: 'https://sahiljunghare1032.github.io',
  education: {
    degree: 'B.Tech, Electronics and Telecommunication Engineering',
    college: 'Government College of Engineering, Amravati',
    detail: 'Final year',
    years: '',
  },
  about: [
    'I am a final-year Electronics and Telecommunication student at Government College of Engineering, Amravati. My focus is embedded hardware: the circuit, the board it lives on and the firmware that makes it useful.',
    'My projects cover that whole path. I have built a Raspberry Pi Pico oscilloscope on my own PCB, an ESP32 alert unit for driver drowsiness, an STM32 robotics control board and a compact I²C to SPI flash module designed in KiCad.',
  ],
  interests: ['Embedded hardware design', 'Robotics and motor control', 'PCB design', 'Electronic product development'],
  philosophy: [
    ['Keep claims to what was tested', 'Each case study separates what works, what is planned and what still needs measuring.'],
    ['Make failure visible', 'DriveGuard stops its motor and signals a fault when the wireless link goes quiet.'],
    ['Simplify the board first', 'On the I²C to SPI module, moving parts before routing kept every signal on one layer.'],
  ],
  direction:
    'I am working towards a career in embedded hardware engineering, in teams that design robotics, automation and electronic products.',
  journey: [
    ['December 2025', 'Wrote a reusable STM32 library for PS4 controller input', 'ps4-stm32-uart'],
    ['April 2026', 'Built and ran the Pico-based digital oscilloscope', 'digital-oscilloscope'],
    ['May 2026', 'Completed the I²C to SPI flash module design', 'i2c-to-spi'],
    ['December 2026', 'Published the DriveGuard prototype', 'driveguard'],
  ],
}
