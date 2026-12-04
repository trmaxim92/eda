import { Controller } from "@hotwired/stimulus"

// Показывает промо-блок каждые N миллисекунд; закрывается кнопкой.
export default class extends Controller {
  static values = { delay: { type: Number, default: 6000 } }

  connect() {
    this.timer = window.setInterval(() => this.open(), this.delayValue)
  }

  disconnect() {
    window.clearInterval(this.timer)
  }

  open() {
    this.element.hidden = false
  }

  close() {
    this.element.hidden = true
  }
}
