import { test, expect } from '@playwright/test';


test('тестові дані для перевірки логіну', async () => { 

    const testEmails = ['test@test.com', 'qa.test@example.com', 'user.example.com', 'user@', ''];
    console.log('Масив Emails до мутації', testEmails);

    testEmails.push('another@example.com');
    console.log('Масив Emails після мутаці]', testEmails);

    let checkPassed = 0; //дана змінна буде перезаписуватись в циклі, const - переприсвоїти не можна

});


test('перевірка кількості знайдених рецептів', async () => { 
    
    const recipesFoundText = '12'; // імітація значення, зчитаного зі сторінки
    const expectedCount = 12;

    const recipesFoundNumber = Number(recipesFoundText);    

    if (recipesFoundNumber === 0) {
        console.log('Резельтатів не знайдено');
    } else if (recipesFoundNumber === expectedCount) {
        console.log(`Знайдено очікувану кількість рецептів: ${recipesFoundNumber}`);
    } else {
        console.log(`Знайдено іншу кількість: ${recipesFoundNumber}`);
    }

    const recipeAuthor = null;
    const authorToShow = recipeAuthor || 'Автор невідомий';
    console.log(authorToShow);

});


test('перебір email через continue і break', async () => { 
    
    const testEmails = ['test@test.com', 'qa.test@example.com', 'user.example.com', 'user@', ''];
    let checkPassed = 0;

    testEmails.push('another@example.com');

    for(const email of testEmails) {
        if(email === '') {
            console.log('Порожнє значення');
            continue;
        } else if(email === 'another@example.com') {
            console.log('Знайдено another@example.com, зупинка циклу');
            break;
        } else {
            console.log(`Превірка №${checkPassed + 1}: ${email}`);
            checkPassed++;
        }
    }

    console.log(`Кількість перевірених Email: ${checkPassed}`);

});


test('зменшення часу приготування через цикли', async () => { 

    let timeToCook = 90;
    console.log(`Цикл while. Початковий час: ${timeToCook}хв`)

    while(timeToCook >= 30){
        timeToCook -= 10; //наближує умову до завершення
        console.log(`Поточний час: ${timeToCook} хв`);
    }

    let timeToCook2 = 90;
    console.log(`\nЦикл do...while. Початковий час: ${timeToCook2} хв`)

    do{
        timeToCook2 -= 10; //наближує умову до завершення
        console.log(`Поточний час: ${timeToCook2} хв`)
    } while (timeToCook2 >= 30);

});