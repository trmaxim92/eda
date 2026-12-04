import { Controller } from "@hotwired/stimulus"

// Модальное окно показывается ровно два раза: через delay и через delay + repeatDelay.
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

    this.timers = [
      window.setTimeout(() => this.open(), this.delayValue),
      window.setTimeout(() => this.open(), this.delayValue + this.repeatDelayValue)
    ]
  }

  disconnect() {
    this.timers?.forEach((timer) => window.clearTimeout(timer))
    document.removeEventListener("keydown", this.onKeydown)
  }

  open() {
    this.element.hidden = false
  }

  close() {
    this.element.hidden = true
  }
}
