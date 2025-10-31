 const GAME_CHOICES = ["Bear", "Ninja", "Hunter"];
        
        let playersChoice;        // Stores the standardized (Forced Case) choice
        let computersChoice;      // Stores the computer's randomized choice
        let winnerMessage;        // Stores the result of a single round (tie, win, lose)
        let finalOutputMessage;   // Stores the concatenated output string for the last round
        let choiceDescription;    // Stores the player's choice description (used with switch)
        let playerwin = 0;
        let computerwin = 0;

        document.getElementById("playerwins").innerHTML = playerwin;
        document.getElementById("computerwins").innerHTML = computerwin;
        function disableChoiceButtons() {
            document.getElementById("Bear").disabled = true;
            document.getElementById("Ninja").disabled = true;
            document.getElementById("Hunter").disabled = true;
            }
        function enableChoiceButtons() {
            document.getElementById("Bear").disabled = false;
            document.getElementById("Ninja").disabled = false;
            document.getElementById("Hunter").disabled = false;
            }

       // Buttons function
            function hunter(){
                playersChoice ="Hunter";
                playround();
            }
            function ninja(){
                playersChoice ="Ninja";
                playround();

            }
            function bear(){
                playersChoice ="Bear";
                playround();

            }
            
            //the function to play a round runs
        function playround() {
            disableChoiceButtons();
            
            const randomIndex = Math.floor(Math.random() * GAME_CHOICES.length);
            computersChoice = GAME_CHOICES[randomIndex];

            switch (playersChoice) {
                case "Bear":
                    choiceDescription = `You chose Bear.`;
                    break;
                case "Ninja":
                    choiceDescription = `You chose Ninja.`;
                    break;
                case "Hunter":
                    choiceDescription = `You chose Hunter.`;
                    break;
                default:
                    choiceDescription = `${playersName} made an invalid choice.`;
                    break;
            }

            if (playersChoice === computersChoice) {
                winnerMessage = "It's a tie!!";
            } 
            else if (
                (playersChoice === "Bear" && computersChoice === "Hunter") ||
                (playersChoice === "Ninja" && computersChoice === "Bear") ||
                (playersChoice === "Hunter" && computersChoice === "Ninja")
            ) {
                winnerMessage = "You win!!";
                playerwin += 1;
            } 
            else {
                winnerMessage = "The computer wins!";
                computerwin += 1;

            }

            // Build and show result
            finalOutputMessage = `${choiceDescription}<br><br>The computer chose ${computersChoice}<br><br>${winnerMessage}`;
            document.getElementById("result").innerHTML = finalOutputMessage;
            document.getElementById("playerwins").innerHTML = playerwin;
            document.getElementById("computerwins").innerHTML = computerwin;

            // Show the result area
            document.getElementById("gameEnd").style.display = 'block';
        }

        function resetGame() {
            document.getElementById("result").innerHTML = "";
            document.getElementById("gameEnd").style.display = 'none';
            enableChoiceButtons();
}