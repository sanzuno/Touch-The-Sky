class UImanager{
displayMainMenu() {
    add([
        sprite("background-0"),
         scale(4)
    ])

    this.displayBlinkingUIMessage(
        "press [ Enter ] to the Control Panel",
        vec2(center().x, center().y + 100)
    )
}}