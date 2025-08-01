import { delay } from "./env";
import {
  gpioSetDirection,
  gpioSetLevel,
  GpioMode,
} from "./gpio";

export function main(): void {
  // Configure GPIO pin 2 as output (mode 2)
  gpioSetDirection(2, GpioMode.Output);
  
  // Blink LED forever
  while (true) {
    gpioSetLevel(2, 1);  // Turn on LED
    delay(1000);         // Wait 1 second
    gpioSetLevel(2, 0);  // Turn off LED
    delay(1000);         // Wait 1 second
  }
}
