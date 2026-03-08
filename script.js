document.addEventListener("DOMContentLoaded", function() {

    const searchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".Medium-progress");
    const hardProgressCircle = document.querySelector(".Hard-progress");
    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("Medium-label");
    const hardLabel = document.getElementById("Hard-label");
    const cardStatsContainer = document.querySelector(".stats-card");

    // return true or false based on a regex
    function validateUsername (username) {
        if(username.trim() === "" ) {
            alert("Username should not be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        const isMatching = regex.test(username);
        if(!isMatching) {
            alert("Invalid Username");
        }
        return isMatching;
    }

    async function fetchUserDetails(username) {
        try{
            searchButton.textContent = "Searching...";
            searchButton.disabled = true;

            // how to hide the previous searched data
            // statsContainer.style.setProperty("display" , hidden );

            // const response = await fetch(url);
            const proxyUrl = 'https://cors-anywhere.herokuapp.com/'
            const targetUrl = 'https://leetcode.com/graphql/';
            const myHeaders = new Headers();
            myHeaders.append("content-type" , "application/json");

            const graphql = JSON.stringify({
                query: "\n    query userSessionProgress($username: String!) {\n allQuestionsCount {\n    difficulty\n     count\n  }\n  matchedUser (username: $username) {\n submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      } \n      totalSubmissionNum {\n      difficulty\n       count\n        submissions\n     }\n     }\n  }\n}\n    ",
                variables: { "username": `${username}`}
            })

            const requestOptions = {
                method: "POST",
                headers: myHeaders,
                body: graphql,
                redirect: "follow"
            };

            const response = await fetch( proxyUrl+targetUrl , requestOptions);

            if (!response.ok) {
                throw new Error("Unable to fetch the User details");
            }
            const parsedData = await response.json();
            console.log("Logging data:", parsedData);

            // want to show this data on UI
            displayUserData(parsedData);
        }
        catch(error) {
            statsContainer.innerHTML = `<p>${error.message}</p>`;
        }
        finally{
            searchButton.textContent = "Search";
            searchButton.disabled = false;
        }
    }

    function updataProgress ( solved , total , label , circle ) {
        // solved -> kitne solve kiye hai
        // total -> total kitne hai
        // label -> kis label me change krna hai
        // circle -> kis circle me change krna hai

        // calculate percentage
        const progressDegree = (solved/total)*100;
        // update percentage
        circle.style.setProperty( "--progress-degree" , `${progressDegree}%`);
        label.textContent = `${solved}/${total}`;
    }

    function displayUserData (parsedData) {

        // total question kitne hai jsonformatter se dekh liye
        const totalQues = parsedData.data.allQuestionsCount[0].count;
        const totalEasyQues = parsedData.data.allQuestionsCount[1].count;
        const totalMediumQues = parsedData.data.allQuestionsCount[2].count;
        const totalHardQues = parsedData.data.allQuestionsCount[3].count;

        // kitne user ne solve kiye hai -> data.matchedUser
        const solvedTotalQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[0].count;
        // here 'count' is total question solved

        const solvedTotalEasyQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[1].count;

        const solvedTotalMediumQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[2].count;

        const solvedTotalHardQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[3].count;

        updataProgress(solvedTotalEasyQues , totalEasyQues , easyLabel , easyProgressCircle );
        updataProgress(solvedTotalMediumQues , totalMediumQues , mediumLabel , mediumProgressCircle );
        updataProgress(solvedTotalHardQues , totalHardQues , hardLabel , hardProgressCircle );

        const cardsData = [
            {label: "Overall Submissions" , value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[0].submissions },

            {label: "Overall Easy Submissions" , value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[1].submissions },

            {label: "Overall Medium Submissions" , value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[2].submissions },

            {label: "Overall Hard Submissions" , value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[3].submissions },

        ];
        console.log("Card ka data:",cardsData);

        cardStatsContainer.innerHTML = cardsData.map(
            data => {
                return `
                    <div class="card">
                    <h3>${data.label}</h3>
                    <p>${data.value}</p>
                    </div>
                `
            }
        ).join("")

    }

    searchButton.addEventListener('click' , function() {
        const username = usernameInput.value;
        console.log("Logging in username:",username);
        if(validateUsername(username) ) {
            fetchUserDetails(username);
        }
    })

})