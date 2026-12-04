import { Controller } from "@hotwired/stimulus"

// Показывает модальное окно с регистрацией каждые N миллисекунд.
export default class extends Controller {
  static values = { delay: { type: Number, default: 6000 } }

  connect() {
    this.timer = window.setInterval(() => this.open(), this.delayValue)
    this.onKeydown = (event) => {
      if (event.key === "Escape") this.close()
    }
    document.addEventListener("keydown", this.onKeydown)
  }

  disconnect() {
    window.clearInterval(this.timer)
    document.removeEventListener("keydown", this.onKeydown)
  }

  open() {
    this.element.hidden = false
  }

  close() {
    this.element.hidden = true
  }
}
