import { Controller } from "@hotwired/stimulus"

// Первый показ модального окна через delay, повторные — через repeatDelay.
export default class extends Controller {
  static values = {
    delay: { type: Number, default: 6000 },
    repeatDelay: { type: Number, default: 10000 }
  }

  connect() {
    this.onKeydown = (event) => {
      if (event.key === "Escape") this.close()
    }
    document.addEventListener("keydown", this.onKeydown)

    this.initialTimer = window.setTimeout(() => {
      this.open()
      this.repeatTimer = window.setInterval(() => this.open(), this.repeatDelayValue)
    }, this.delayValue)
  }

  disconnect() {
    window.clearTimeout(this.initialTimer)
    window.clearInterval(this.repeatTimer)
    document.removeEventListener("keydown", this.onKeydown)
  }

  open() {
    this.element.hidden = false
  }

  close() {
    this.element.hidden = true
  }
}
