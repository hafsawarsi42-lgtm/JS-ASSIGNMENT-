let userInput = prompt("Enter a weather name:\n1. Summer\n2. Winter\n3. Autumn\n4. Spring\n5. Rainy\n6. Foggy");

let weather = userInput.toLowerCase();
if (weather === "winter"){
    
    document.write(`
        <div class="main">
            <div class="card" style="width: 30rem; height: 40rem;">
                <div class="card-body">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRoUbo2N-bxWDv19wI_vvWtY1EnA2fguOZxfvrLMxCSJ1eI9B73Xuhvks&s=10" class="card-img" alt="...">
                    <h5 class="mt-2 mb-0"> Winter! &#10052;</h5>
                    <p class="card-text fg-2">A little snow, a little warmth, a lot of happiness. May this winter bring soft mornings, peaceful evenings, warm hugs and beautiful memories that stay forever.</p>
                    <small class="fg-3">Made with a little winter love ♡</small>
                </div>
            </div>
        </div>
    `);
    
}

else if ( weather=== "summer"){  
document.write(` <div class="summer-main">
    <div class="card summer-card" style="width: 30rem; height: 40rem;">
        <div class="card-body summer-body">
            <img src="https://img.magnific.com/premium-photo/summer-sunset-background-illustration-ai-generativexa_115919-8708.jpg" class="summer-card-img" alt="Summer">

            <h5 class="summer-heading mt-2 mb-0"> Summer! &#9728;</h5>

            <p class="summer-card-text">Sunshine on my face, warm breeze in my hair, and happiness in the little moments. May this summer bring endless smiles, beautiful memories and sunshine to your heart.</p>

            <small class="summer-small">Sending you sunshine & summer smiles ♡</small>
        </div>
    </div>
</div>
`)
 }
 else if (weather==="autumn"){
    document.write(`<div class="autumn-main">
    <div class="card autumn-card" style="width: 30rem; height: 40rem;">
        <div class="card-body autumn-body">
            <img src="./assests/images/autum-2.png" class="autumn-img" alt="Autumn">

            <h5 class="autumn-heading mt-2 mb-0"> Autumn! 🍂</h5>

            <p class="autumn-text">Golden leaves, cozy moments, cool breezes and warm memories. May this autumn fill your days with peace, happiness and beautiful little moments.</p>

            <small class="autumn-small">Sending you autumn warmth & cozy vibes ♡</small>
        </div>
    </div>
</div>

`)}
else if (weather=== "spring"){
document.write(` <div class="spring-main">
    <div class="card spring-card" style="width: 30rem; height: 40rem;">
        <div class="card-body spring-body">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPsvZ2nlR_P5A8bJ29fbrYOGp5Z1SksC9y6iB9UpktDjZeDiXCdRldKRB6&s=10" class="spring-img" alt="Spring">

            <h5 class="spring-heading mt-2 mb-0">Spring! 🌸</h5>

            <p class="spring-text">Flowers bloom, gentle breezes flow, and nature comes alive with colors. May this spring bring fresh beginnings, happiness, peaceful days and beautiful memories.</p>

            <small class="spring-small">Sending you blooming happiness & love ♡</small>
        </div>
    </div>
</div>`)
}
 
else if ( weather=== "rainy"){
   document.write(`<div class="rainy-main">
    <div class="card rainy-card" style="width: 30rem; height: 40rem;">
        <div class="card-body rainy-body">
            <img src="./assests/images/rain-card.png" class="rainy-img" alt="Rainy Season">
            <h5 class="rainy-heading mt-2 mb-0"> Rainy Season! 🌧️</h5>
            <p class="rainy-text">Raindrops fall, clouds gather, and nature turns fresh and green. Enjoy the peaceful sound of rain, cozy moments, cool breezes and the beautiful magic of the monsoon season.</p>
            <small class="rainy-small">Let the rain wash away the worries ♡</small>
        </div>
    </div>
</div>  `)

}
else if (weather === "foggy"){
    document.write(
        `<div class="foggy-main">
    <div class="card foggy-card" style="width: 30rem; height: 40rem;">
        <div class="card-body foggy-body">
            <img src="https://images.openai.com/static-rsc-4/L8JBFK59BRSln5_8gcHxfIaYWmjVpQCuzUq4OmVSfFiHzbAET4s7DIGBFmRqT_Z1Ov7fLQ2iFX9ahEjtvrPucmxw8CIAj4nExEh4QN4_M6aD3VLIZiRwrNZc3hLDjUxc5UoqRncr5oujLGLXBkWkfzZk0rmItIlgdimnqRadKZBlpDiyIyoqTL8Tm8Ek6-L-?purpose=fullsize" class="foggy-img" alt="Foggy Weather">

            <h5 class="foggy-heading mt-2 mb-0">Hello, Foggy Weather! 🌫️</h5>

            <p class="foggy-text">A quiet world wrapped in mist, soft clouds floating low, and peaceful mornings filled with mystery. May this foggy weather bring calm moments, cozy feelings and a little magic to your day.</p>

            <small class="foggy-small">Lost in the mist, found in peace ♡</small>
        </div>
    </div>
</div>`
    )
}
else{
document.write(
    `   <div class="mystery-main">
            <div class="card mystery-card" style="width: 30rem; height: 40rem;">
                <div class="card-body mystery-body">

                    <img src="./assests/images/mystery-weather.png" class="mystery-img" alt="Mystery Weather">

                    <h5 class="mystery-heading mt-2 mb-0">
                        Weather Unknown! 🛸
                    </h5>

                    <p class="mystery-text">
                      You typed: ${userInput} 😂
                      <br><br>
                        We checked the clouds, the stars and even asked the moon...
                        but we still can't figure out what you typed!
                        Maybe the universe is keeping a secret.
                        😂
                    </p>

                    <small class="mystery-small">
                        Try a real weather or surprise us again ♡
                    </small>

                </div>
            </div>
        </div>`
)
}