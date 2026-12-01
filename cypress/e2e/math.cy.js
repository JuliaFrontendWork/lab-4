describe('Лабораторна робота №4 - Math', () => {
  it('Виконання математичного завдання', () => {
    // Відкриваємо сторінку із завданням
    cy.visit('http://suninjuly.github.io/math.html');

    // Отримуємо значення змінної x
    cy.get('#input_value')
      .invoke('text')
      .then((text) => {
        // Перетворюємо отримане значення з тексту на число
        const x = Number(text);

        // Обчислюємо математичну функцію
        // y = ln(|12 * sin(x)|)
        const answer = Math.log(Math.abs(12 * Math.sin(x)));

        // Вводимо отриману відповідь у текстове поле
        cy.get('#answer').type(answer.toString());
      });

    // Встановлюємо прапорець "I'm the robot"
    cy.get('#robotCheckbox').check();

    // Вибираємо радіокнопку "Robots rule!"
    cy.get('#robotsRule').check();

    // Натискаємо кнопку Submit
    cy.get('button[type="submit"]').click();
  });
});
