var currentPaper = "britain";
var currentQ;
var currentSelect;
var selected;
var currentGreen;

function onStart() {
//main program
/*
    set of questions. then we have 4 choices for each, 
    one correct.
    have a fuller explanation for the correct choice, 
    which shows in feedback
*/
selected = false;
//check which paper is selected
}

//when user chooses answer
function selectAnswer(index) {
    choice = currentQ.options[index];
    question = currentQ;
    if (!selected) {
        if (choice == question.answer) {
        document.getElementById("feedback").style.color = "#a8d5b5";
        document.getElementById("feedback").textContent = ("✔ CORRECT - " + question.feedback);
        }
        else {
            document.getElementById("feedback").style.color = "#f38a8a";
            document.getElementById("feedback").textContent = ("✘ INCORRECT - " + question.feedback);
            getChoice(choice, currentQ);
        }
        document.getElementById("feedback").style.display = "block";
        document.getElementById("nextQButton").style.display = "block";
        getCorrectOpt(question);
        document.getElementById("feedback").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        selected = true;
    }

}

function getChoice(choice, question) {
    let options = document.getElementsByClassName("but");
    for (let i = 0; i < 4; i++) {
        if (question.options[i] == choice) {
            let id = String(options[i].id); 
            currentSelect = id;
            document.getElementById(id).style.backgroundColor = "#f38a8a";
            document.getElementById(id).style.color = "black";
            //#66BB6A green?
            //#7c3a3a red

        }
    }
}
//display right answer
function getCorrectOpt(question) {
    let options = document.getElementsByClassName("but");
    for (let i = 0; i < 4; i++) {
        if (question.options[i] == question.answer) {
            let id = String(options[i].id); 
            currentGreen = id;
            document.getElementById(id).style.backgroundColor = "#a8d5b5";
            document.getElementById(id).style.color = "black";
            //#66BB6A green?
            //#7c3a3a red

        }
    }
}

//go to nextQ
function nextQuestion() {
    displayQ(currentPaper);
    document.getElementById("feedback").textContent = "";
    document.getElementById("nextQButton").style.display = "none";
    if (currentGreen) {
        document.getElementById(currentGreen).style.backgroundColor = "#21262d";
        document.getElementById(currentGreen).style.color = "white";
    }
    if (currentSelect) {
        document.getElementById(currentSelect).style.backgroundColor = "#21262d";
        document.getElementById(currentSelect).style.color = "white";
    }

    selected = false;
}

//display the Q
function displayQ(paper) {
    if (paper == "US") {
        const Q = chooseQ(usQs);
        currentQ = Q;
        
        //document.getElementById("qTopic").textContent = Q.topic;
        document.getElementById("qTitle").textContent = Q.question;

        document.getElementById("op1").textContent = Q.options[0];
        document.getElementById("op2").textContent = Q.options[1];
        document.getElementById("op3").textContent = Q.options[2];
        document.getElementById("op4").textContent = Q.options[3];
    }    
    else if (paper == "britain") {
        const Q = chooseQ(britishQs);
        currentQ = Q;
        
        //document.getElementById("qTopic").textContent = Q.topic;
        document.getElementById("qTitle").textContent = Q.question;

        document.getElementById("op1").textContent = Q.options[0];
        document.getElementById("op2").textContent = Q.options[1];
        document.getElementById("op3").textContent = Q.options[2];
        document.getElementById("op4").textContent = Q.options[3];

    }
}

//randomly choose a Q
function chooseQ(questions) {
    const randomQ = questions[Math.floor(Math.random() * questions.length)];
    return randomQ;
}

//check which paper is selected
function checkPaper(paper) {
    if (paper == "US") {
        return true;
    }
    else {
        return false;
    }
}

//when US button pressed
function usButtonPress() {
    
    if (currentPaper == "US") { return; }

    selected = false;
    document.getElementById("centre").style.display = "block";
    if (currentGreen) {
        document.getElementById(currentGreen).style.backgroundColor = "#21262d";
        document.getElementById(currentGreen).style.color = "white";
    }
    if (currentSelect) {
        document.getElementById(currentSelect).style.backgroundColor = "#21262d";
        document.getElementById(currentSelect).style.color = "white";
    }
    //main bit
    if (currentPaper != "US") {
        document.getElementById("nextQButton").style.display = "none";
        document.getElementById("feedback").textContent = "";
        document.getElementById("desc").textContent = "";
        document.getElementById("title").textContent = "US History"
        displayQ("US");
    }
    else {

    }
    currentPaper = "US";
}

//when britain button pressed
function britainButtonPress() {

    if (currentPaper == "britain") { return; }

    selected = false;
    document.getElementById("centre").style.display = "block";
    if (currentGreen) {
        document.getElementById(currentGreen).style.backgroundColor = "#21262d";
        document.getElementById(currentGreen).style.color = "white";
    }
    if (currentSelect) {
    document.getElementById(currentSelect).style.backgroundColor = "#21262d";
    document.getElementById(currentSelect).style.color = "white"; 
    }
    //main bit
    if (currentPaper != "britain") {
        document.getElementById("nextQButton").style.display = "none";
        document.getElementById("feedback").textContent = "";
        document.getElementById("desc").textContent = "";
        document.getElementById("title").textContent = "British History"
        displayQ("britain");
    }
    else {

    }

    currentPaper = "britain";
}

const britishQs = [
    {
        topic: "Wilson's Labour Governments 1964-70",
        question: "Why did Labour win the 1964 general election?",
        options: ["A major economic recession had devastated living standards under the Conservatives", "Labour was seen as a modern fresh start - Wilson's youthful image, 'white heat of technology' agenda, and Conservative scandals gave Labour a 4-seat majority", "Wilson won a landslide on the strength of his economic programme alone", "The Liberal Party collapsed, with most of its votes going to Labour"],
        answer: "Labour was seen as a modern fresh start - Wilson's youthful image, 'white heat of technology' agenda, and Conservative scandals gave Labour a 4-seat majority",
        feedback: "Labour was considered a fresh start - creating the Department of Economic Affairs, National Plan, Department of Technology, and seven new universities. Wilson at 48 was younger and more modern than Home. Conservative scandals had damaged their image. Labour won a 4-seat majority in 1964, growing to 96 seats in 1966."
    },
    {
        topic: "Wilson's Labour Governments 1964-70",
        question: "What was the 1967 devaluation of the pound?",
        options: ["The pound was devalued by 5% - Wilson handled it calmly and it caused little damage", "The pound was devalued by 10% - Wilson successfully blamed the Conservative legacy", "The pound was devalued by 14% from 2.80 to 2.40 dollars - Callaghan resigned as Chancellor and it was a political catastrophe", "The pound was devalued by 25% - immediately boosting exports"],
        answer: "The pound was devalued by 14% from 2.80 to 2.40 dollars - Callaghan resigned as Chancellor and it was a political catastrophe",
        feedback: "In November 1967 the pound was devalued by 14% from 2.80 to 2.40 dollars. Wilson's ill-judged TV broadcast appeared to deny the severity. Callaghan resigned as Chancellor, swapping roles with Roy Jenkins. It was a political catastrophe for the government."
    },
    {
        topic: "Wilson's Labour Governments 1964-70",
        question: "What was 'In Place of Strife' and why did it fail?",
        options: ["Barbara Castle's 1969 White Paper proposing strike ballots and fines - opposed by the TUC and Callaghan, Wilson accepted defeat", "A successful trade union reform programme that reduced strikes by 50%", "A redundancy protection act giving workers the right to appeal against unfair dismissal", "A pay agreement between the TUC and government that successfully held wages down"],
        answer: "Barbara Castle's 1969 White Paper proposing strike ballots and fines - opposed by the TUC and Callaghan, Wilson accepted defeat",
        feedback: "'In Place of Strife' was Barbara Castle's January 1969 White Paper proposing strike ballots and fines for rule-breaking. It met with extreme protests from the TUC and Labour Party. Home Secretary Callaghan opposed it. Wilson accepted defeat - reforms were needed but Labour could not carry them through."
    },
    {
        topic: "Wilson's Labour Governments 1964-70",
        question: "By how much did working days lost through strikes increase under Wilson 1963-69?",
        options: ["From 500,000 to 3 million", "From 1.75 million to 7 million", "From 1 million to 2 million", "From 2 million to 5 million"],
        answer: "From 1.75 million to 7 million",
        feedback: "Working days lost through strikes increased from 1.75 million in 1963 to 2.9 million in 1965 and 7 million in 1969. This alarming rise, including 'wildcat' strikes led by shop stewards, was a key reason Wilson tried - and failed - to introduce 'In Place of Strife'."
    },
    {
        topic: "Wilson's Labour Governments 1964-70",
        question: "What did the 1965 LSE study reveal about poverty?",
        options: ["That poverty was exclusively concentrated in the elderly and could be solved by raising pensions", "That poverty was overwhelmingly caused by unemployment rather than low wages", "That poverty had been virtually eliminated by the welfare state", "That poverty had risen from 7.8% in 1953-54 to 14.2% in 1960, with over 2 million children in low income households"],
        answer: "That poverty had risen from 7.8% in 1953-54 to 14.2% in 1960, with over 2 million children in low income households",
        feedback: "The study showed poverty had risen from 7.8% in 1953-54 to 14.2% in 1960. Over 2 million children were in low income households, and up to 3 million elderly never claimed their entitled benefits. It led to the Child Poverty Action Group being set up in March 1965."
    },
    {
        topic: "Wilson's Labour Governments 1964-70",
        question: "Why did Labour lose the 1970 general election?",
        options: ["Key industries declined, unemployment rose from 400,000 to 600,000, and ongoing issues with the pound, poverty, and trade unions eroded support", "Heath ran a brilliant campaign winning over traditional Labour voters in northern cities", "The 1967 devaluation caused a deep recession from which Labour never recovered", "Wilson resigned before the election and Labour failed to unite behind a new leader"],
        answer: "Key industries declined, unemployment rose from 400,000 to 600,000, and ongoing issues with the pound, poverty, and trade unions eroded support",
        feedback: "Many traditional supporters felt the government had failed to live up to its promises. Key industries - shipbuilding, coal mining, railway - continued to decline. Unemployment rose from 400,000 to just over 600,000 by 1970."
    },
    {
        topic: "Wilson's Labour Governments 1964-70",
        question: "What was Labour's majority after the 1966 general election?",
        options: ["4 seats", "150 seats", "30 seats", "96 seats"],
        answer: "96 seats",
        feedback: "The 1966 general election saw Labour win a 96-seat majority - the highest share of the vote since 1945. This gave Wilson the mandate to pursue his modernising agenda, though economic problems soon undermined his government."
    },
    {
        topic: "Wilson's Labour Governments 1964-70",
        question: "What was the 800 million pound BOP deficit that Wilson inherited, and why did it matter?",
        options: ["It forced immediate devaluation of the pound in 1964", "It was a minor inconvenience that Wilson resolved within a year through modest cuts", "It led Wilson to impose savage spending cuts that caused a recession", "It was a major constraint - Wilson refused devaluation, borrowed from the IMF, held wages down, but was forced to devalue in 1967"],
        answer: "It was a major constraint - Wilson refused devaluation, borrowed from the IMF, held wages down, but was forced to devalue in 1967",
        feedback: "Wilson inherited an 800 million pound BOP deficit from the Conservatives. He refused devaluation, Chancellor Callaghan borrowed heavily from the IMF and held wages down while raising import duties. But the pound was finally devalued by 14% in November 1967 - a political catastrophe."
    },
    {
        topic: "Liberal Legislation 1960s",
        question: "What were the cases of Derek Bentley and Ruth Ellis, and how did they shape opinion on capital punishment?",
        options: ["Both were pardoned posthumously by Parliament, leading directly to the abolition debate", "Both were convicted for murders they clearly committed but the brutality of executions caused public revulsion", "Bentley was hanged despite having a mental age of a child, while Ellis shot an abusive partner who had caused her a miscarriage - 600 letters called for her reprieve", "Both were exonerated after wrongful convictions, demonstrating the risk of executing the innocent"],
        answer: "Bentley was hanged despite having a mental age of a child, while Ellis shot an abusive partner who had caused her a miscarriage - 600 letters called for her reprieve",
        feedback: "Bentley had a mental age of a child yet was hanged because his younger accomplice Craig, who fired the shot, was too young to hang. Ruth Ellis shot an abusive boyfriend who had caused her a miscarriage by punching her in the stomach. 600 letters called for a reprieve."
    },
    {
        topic: "Liberal Legislation 1960s",
        question: "What was the background to the Sexual Offences Act 1967?",
        options: ["American pressure to modernise Britain's laws as a condition of continued financial support", "The 1957 Wolfenden Report called for decriminalisation of homosexual acts - backbencher Leo Abse led the resulting campaign", "The Act was introduced following a series of high-profile prosecutions of prominent gay men", "The Act was introduced following a government inquiry into sexual crimes against women"],
        answer: "The 1957 Wolfenden Report called for decriminalisation of homosexual acts - backbencher Leo Abse led the resulting campaign",
        feedback: "The 1957 Wolfenden Report called for decriminalisation. The Homosexual Law Reform Society campaigned since 1958. Backbencher Leo Abse led the campaign resulting in the 1967 Act. However, the age of consent was 21, privacy was narrowly defined, and Abse concluded the Act would be criticised for not going far enough."
    },
    {
        topic: "Liberal Legislation 1960s",
        question: "What was the situation with abortion before the 1967 Abortion Act?",
        options: ["Abortion was legal in all circumstances up to 12 weeks", "Private clinics were only accessible to the wealthy while others relied on dangerous backstreet abortions - 100,000-200,000 per year", "Abortion was legal but unavailable on the NHS, causing inequality of access", "Abortion was legal only when the mother's life was at risk, requiring three doctors' approval"],
        answer: "Private clinics were only accessible to the wealthy while others relied on dangerous backstreet abortions - 100,000-200,000 per year",
        feedback: "Private clinics were only accessible to upper classes. Others relied on dangerous backstreet abortions - 100,000-200,000 per year with 35,000 admitted to hospital. The Thalidomide disaster, in which a drug caused horrible birth defects from 1959-62, massively swayed public opinion."
    },
    {
        topic: "Liberal Legislation 1960s",
        question: "What did the Divorce Reform Act 1969 change?",
        options: ["It made divorce available on demand after a 6-month cooling off period", "It banned divorce for the first five years of marriage", "It removed the requirement to prove fault - couples could divorce after 2 years separation if both agreed, or 5 if only one agreed", "It extended legal aid to cover divorce proceedings for the first time"],
        answer: "It removed the requirement to prove fault - couples could divorce after 2 years separation if both agreed, or 5 if only one agreed",
        feedback: "The Divorce Reform Act 1969 removed the requirement to prove fault, ending the need for private investigators only the wealthy could afford. Couples could divorce after 2 years separation if both agreed, or 5 years if only one agreed. Divorce rates rose from 7% to nearly half by the 1970s."
    },
    {
        topic: "Liberal Legislation 1960s",
        question: "What did the Theatre Act 1968 achieve?",
        options: ["It abolished stage censorship - scripts had previously needed to be licensed through the Lord Chamberlain's office", "It imposed new censorship rules on theatre to counteract the permissive society", "It introduced government funding for regional theatres for the first time", "It required all theatre productions to carry age ratings similar to film certificates"],
        answer: "It abolished stage censorship - scripts had previously needed to be licensed through the Lord Chamberlain's office",
        feedback: "The Theatre Act 1968 abolished stage censorship. Until this point scripts had to be licensed through the Lord Chamberlain's office. Backed by Labour backbencher George Strauss and supported by Roy Jenkins, it enabled writers to experiment with new styles."
    },
    {
        topic: "Liberal Legislation 1960s",
        question: "What was the Murder (Abolition of Death Penalty) Act 1965?",
        options: ["It transferred the decision to impose the death penalty from judges to juries", "It abolished the death penalty on a trial basis for 5 years, then made permanent in 1969", "It reduced the death penalty to cases of multiple murder only", "It permanently abolished the death penalty and introduced life imprisonment immediately"],
        answer: "It abolished the death penalty on a trial basis for 5 years, then made permanent in 1969",
        feedback: "The Murder (Abolition of Death Penalty) Act 1965 abolished the death penalty on a trial basis for 5 years, then made permanent in 1969. Prisoner beating ceased in 1967. Jenkins also introduced majority jury verdicts - 10/12 rather than full unanimity. Despite these reforms, the rate of violent crime went up."
    },
    {
        topic: "Social and Cultural Change 1960s",
        question: "How did television transform British society in the 1960s?",
        options: ["Television was exclusively a BBC monopoly until 1970 maintaining strict public broadcasting standards", "From two thirds never having seen a TV in 1949, there were 13 million licence holders by 1964 - Coronation Street had 20 million viewers by 1961", "Television primarily reinforced conservative values throughout the decade", "Television remained a luxury item throughout the 1960s, only reaching 30% of households by 1970"],
        answer: "From two thirds never having seen a TV in 1949, there were 13 million licence holders by 1964 - Coronation Street had 20 million viewers by 1961",
        feedback: "Two thirds of the population had never seen a TV in 1949. The 1953 Coronation took viewers from 1.5 million to 3 million overnight. By 1964 there were 13 million licence holders. ITV launched in 1955. Coronation Street had 20+ million viewers by October 1961."
    },
    {
        topic: "Social and Cultural Change 1960s",
        question: "How did pirate radio emerge and how did the government respond?",
        options: ["Pirate radio was tolerated as a harmless novelty and eventually absorbed into the BBC without legislation", "The government licensed pirate stations as commercial radio, creating a mixed broadcasting economy", "Radio Caroline launched in 1964 from a ship off Essex - the government shut offshore stations down in 1967 and launched Radio One", "Pirate radio was immediately suppressed by the Post Office, which jammed all unlicensed broadcasts"],
        answer: "Radio Caroline launched in 1964 from a ship off Essex - the government shut offshore stations down in 1967 and launched Radio One",
        feedback: "At the start of the 1960s the BBC had no station for popular music. Radio Caroline launched in 1964 from a ship off the Essex coast. The government introduced the Marine Broadcasting Act 1967 to shut down offshore stations, then launched Radio One - recruiting former pirate DJs like Tony Blackburn."
    },
    {
        topic: "Social and Cultural Change 1960s",
        question: "What were the limits of the 'permissive society'?",
        options: ["There were no significant limits - British society was transformed root and branch by liberal attitudes", "The permissive society was limited entirely to London with no impact on provincial Britain", "Religious opposition from Catholic and Anglican churches successfully blocked most permissive legislation", "A 1969 survey showed only 5% welcomed easier laws as the most important change, and surveys found most young people were virgins on marriage"],
        answer: "A 1969 survey showed only 5% welcomed easier laws as the most important change, and surveys found most young people were virgins on marriage",
        feedback: "A New Society survey in 1969 showed only 5% welcomed easier laws as the most important 60s change. 77% thought too much publicity was given to sex, and 71% believed murderers ought to be hanged. Surveys by Schofield and Gorer found promiscuity was not common teenage behaviour."
    },
    {
        topic: "Social and Cultural Change 1960s",
        question: "How much did ITV advertising revenues grow between 1956 and 1961?",
        options: ["From 20 million to 60 million pounds", "From 5 million to 30 million pounds", "From 8 million to 50 million pounds", "From 13 million to 93 million pounds"],
        answer: "From 13 million to 93 million pounds",
        feedback: "ITV proved a 'licence to print money' - advertising revenue grew from 13 million pounds in 1956 to 93 million pounds in 1961. Lord Reith, the BBC's first Director-General, likened ITV to 'smallpox, bubonic plague and the black death'."
    },
    {
        topic: "Social and Cultural Change 1960s",
        question: "What was Mary Whitehouse's campaign and what did it achieve?",
        options: ["She successfully had ITV's licence revoked and forced it to adopt BBC-style public service obligations", "She successfully lobbied Parliament to introduce a Broadcasting Standards Act", "She led the Clean Up TV campaign attracting nearly 500,000 petitions, but ultimately failed to impact programmes shown", "Her campaign was widely ridiculed and attracted fewer than 10,000 supporters"],
        answer: "She led the Clean Up TV campaign attracting nearly 500,000 petitions, but ultimately failed to impact programmes shown",
        feedback: "Mary Whitehouse led the Clean Up TV campaign, attracting nearly 500,000 petitions. This led to the National Viewers and Listeners Association in 1965, soon with 100,000 members. But it failed to impact programmes shown. Michael Grade put it: 'she really wanted television to be propaganda for a very moral view of the world'."
    },
    {
        topic: "Social and Cultural Change 1960s",
        question: "What percentage of May 1965's top 10 US singles chart positions were held by British acts?",
        options: ["5 out of 10", "9 out of 10", "7 out of 10", "All 10 out of 10"],
        answer: "9 out of 10",
        feedback: "In May 1965, British records held 9 out of 10 top places in the US singles chart, demonstrating the extraordinary global impact of British pop music - the Beatles, Rolling Stones, and others - during the 1960s."
    },
    {
        topic: "Women's Rights 1964-70",
        question: "What was the Ford Dagenham Strike of 1968 and what did it lead to?",
        options: ["Male workers struck in support of female colleagues' equal pay demands, winning immediate equality", "Women sewing machinists walked out over a regrading leaving them 15% below male rates - it led directly to the 1970 Equal Pay Act", "Female workers struck demanding access to the same training schemes as men", "A wildcat strike by women workers that the TUC refused to support, highlighting union sexism"],
        answer: "Women sewing machinists walked out over a regrading leaving them 15% below male rates - it led directly to the 1970 Equal Pay Act",
        feedback: "Women sewing machinists at Ford's Dagenham plant walked out in 1968, halting car production. The regrading left them 15% below the male rate. Barbara Castle intervened - their pay was raised to 8% below men's rate. Only by 1984 was 95% of men's rate secured. It led directly to the 1970 Equal Pay Act."
    },
    {
        topic: "Women's Rights 1964-70",
        question: "What proportion of the labour force were women in 1951 compared to 1971?",
        options: ["20% in 1951 rising to 28% in 1971", "35% in 1951 rising to 42% in 1971", "25% in 1951 rising to 30% in 1971", "31% in 1951 rising to 37% in 1971"],
        answer: "31% in 1951 rising to 37% in 1971",
        feedback: "Women rose from 31% of the total labour force in 1951 to 37% in 1971. However, a 1965 Ministry of Labour survey found most women employed in low skill, low pay jobs - only 5% were managers, the same figure in 1970."
    },
    {
        topic: "Women's Rights 1964-70",
        question: "What were the limitations of the Women's Liberation Movement?",
        options: ["Male left-wing comrades expected women to 'lick envelopes and make tea'; popular magazines kept revisiting 'getting and keeping your man'; and sexual freedom created new objectification", "It failed entirely to achieve any legislative change during the 1960s and 1970s", "It was entirely middle class with no connection to working class women's concerns", "The movement was illegal under obscenity laws and its leaders were frequently imprisoned"],
        answer: "Male left-wing comrades expected women to 'lick envelopes and make tea'; popular magazines kept revisiting 'getting and keeping your man'; and sexual freedom created new objectification",
        feedback: "Male comrades on the left expected women to 'lick envelopes and make tea rather than make speeches'. Popular publications like Woman's Own constantly revisited 'getting and keeping your man'. Sexual freedom led to new objectification - women were increasingly sexualised rather than liberated."
    },
    {
        topic: "Immigration and Race 1964-70",
        question: "What was the Commonwealth Immigrants Act 1968 and why was it controversial?",
        options: ["It introduced a language test for all Commonwealth immigrants seeking permanent residence", "Triggered by the Kenyan Asian influx, it restricted citizenship to those with a parent or grandparent born in the UK", "It banned all new Commonwealth immigration regardless of passport status", "It reduced work vouchers to 8,500 per year with broad parliamentary support"],
        answer: "Triggered by the Kenyan Asian influx, it restricted citizenship to those with a parent or grandparent born in the UK",
        feedback: "When Kenya gained independence in 1963, 40,000 Asians held British passports. 13,000 arrived in the first two months of 1967 alone. The emergency Act restricted citizenship to those with at least one parent or grandparent born in the UK - effectively excluding Kenyan Asians. 35 Labour, 15 Tory, and all Liberal MPs voted against it."
    },
    {
        topic: "Immigration and Race 1964-70",
        question: "What was Enoch Powell's 'Rivers of Blood' speech?",
        options: ["A private letter to the Prime Minister leaked to the press calling for voluntary repatriation", "A measured parliamentary speech calling for immigration controls, widely supported by both parties", "A House of Commons speech that led directly to the Race Relations Act 1968 being strengthened", "A speech predicting racial violence and arguing the Race Relations Bill would give 'the black man the whip hand' - Heath sacked him, yet 74% of a poll supported Powell"],
        answer: "A speech predicting racial violence and arguing the Race Relations Bill would give 'the black man the whip hand' - Heath sacked him, yet 74% of a poll supported Powell",
        feedback: "Powell's speech predicted racial violence: 'I seem to see the Tiber foaming with much blood'. He argued the Race Relations Bill would mean 'the black man will have the whip hand over the white man'. Heath sacked him from the shadow cabinet, yet 74% of a poll supported Powell, 80% wanted stricter controls, and he received 43,000 letters within weeks."
    },
    {
        topic: "Immigration and Race 1964-70",
        question: "How many Kenyan Asians arrived in the first two months of 1967?",
        options: ["Around 7,000", "Around 20,000", "Around 13,000", "Around 3,000"],
        answer: "Around 13,000",
        feedback: "Around 13,000 Kenyan Asians arrived in the first two months of 1967 alone - prompting the emergency Commonwealth Immigrants Act 1968 which restricted UK citizenship to those with at least one parent or grandparent born in the UK."
    },
    {
        topic: "Northern Ireland 1964-70",
        question: "What was the Battle of the Bogside in 1969?",
        options: ["Skirmishes after the Apprentice Boys march rapidly escalated - 8 were killed, 750 injured, and 2.25 million pounds in damage caused", "A siege of the Bogside by British troops that ended with IRA surrender", "An IRA attack on the RUC that killed 15 police officers", "A loyalist attack on Catholic homes in Belfast that triggered British Army deployment"],
        answer: "Skirmishes after the Apprentice Boys march rapidly escalated - 8 were killed, 750 injured, and 2.25 million pounds in damage caused",
        feedback: "The Apprentice Boys were permitted to march through Londonderry, passing close to the Catholic Bogside. Skirmishes rapidly escalated into a full-scale uprising. The RUC used tear gas and baton charges. 8 were killed by the RUC and B Specials, at least 750 injured, and 2.25 million pounds in compensation was owed."
    },
    {
        topic: "Northern Ireland 1964-70",
        question: "What was the impact of the Falls Road Curfew of 1970?",
        options: ["It led to the Sunningdale Agreement as both sides sought to de-escalate tensions", "It successfully suppressed IRA activity and reduced violence for the next two years", "The army found 100 weapons but caused considerable damage and 4 deaths - overnight, Catholic opinion turned from neutral to outright hostility", "It was welcomed by Catholic communities as proof the army was targeting IRA gun caches"],
        answer: "The army found 100 weapons but caused considerable damage and 4 deaths - overnight, Catholic opinion turned from neutral to outright hostility",
        feedback: "The Falls Road curfew of 1970 saw the army find 100 weapons, but considerable damage was done to households and 4 people died - none with any IRA connection. Overnight, population sentiment turned from neutral or sympathetic to the military presence to outright hatred."
    },
    {
        topic: "Education Reform 1960s",
        question: "What was Tony Crosland's Circular 10/65?",
        options: ["Rather than ordering comprehensivisation, it requested it - making funding for new school buildings available only for comprehensives", "It ordered all local authorities to immediately convert grammar schools to comprehensives", "It introduced the national curriculum for the first time", "It created the polytechnic system by converting technical colleges into degree-awarding institutions"],
        answer: "Rather than ordering comprehensivisation, it requested it - making funding for new school buildings available only for comprehensives",
        feedback: "Crosland accelerated the shift to comprehensives via Circular 10/65, making funding for new school buildings only available for comprehensives. He privately declared: 'If it's the last thing I do, I'm going to destroy every f***ing grammar school in England. And Wales. And Northern Ireland.' Change had already begun - 90 of 146 authorities were moving to comprehensives by 1962."
    },
    {
        topic: "Education Reform 1960s",
        question: "What was the Open University and why was Wilson proud of it?",
        options: ["High quality degree-level learning taught by radio and TV for those who had never attended university - by 1980 it had 70,000 students", "A distance learning programme exclusively for women returning to work after raising children", "A government-funded adult literacy programme that expanded into higher education", "A network of evening classes bringing degree-level education to factory workers"],
        answer: "High quality degree-level learning taught by radio and TV for those who had never attended university - by 1980 it had 70,000 students",
        feedback: "Wilson said the Open University was what he most wanted to be remembered for. Jennie Lee was appointed to handle the project - her working class background was crucial. First students began January 1971, taught by radio and TV. Tory Ian Macleod called it 'blithering nonsense'. By 1980 it had 70,000 students, awarding more degrees than Oxbridge."
    },
    {
        topic: "Education Reform 1960s",
        question: "What did the Robbins Report 1963 reveal about university attendance in Britain?",
        options: ["Only 10% of Britain's youngsters attended its 30 universities vs 25% in France and 40% in the USA", "Only 4% of Britain's youngsters attended its 30 universities vs 12% in France and 25% in the USA", "Only 2% of Britain's youngsters attended its 30 universities vs 8% in France and 15% in the USA", "Only 8% of Britain's youngsters attended its 30 universities vs 20% in France and 35% in the USA"],
        answer: "Only 4% of Britain's youngsters attended its 30 universities vs 12% in France and 25% in the USA",
        feedback: "The Robbins Report 1963 revealed just 4% of Britain's youngsters attended its 30 universities vs 12% in France, 25% in the USA, with most following arts-related courses - few studying science and technology. This led to significant expansion of higher education."
    },
    {
        topic: "Wilson and Foreign Policy",
        question: "How did Wilson handle British military commitment to Vietnam?",
        options: ["Wilson sent 5,000 British troops under pressure from President Johnson", "Wilson supported the US position publicly but privately lobbied Johnson for a ceasefire", "Wilson never sent a single regular soldier to Vietnam, despite enormous pressure from Johnson", "Wilson offered naval support but refused to commit ground troops"],
        answer: "Wilson never sent a single regular soldier to Vietnam, despite enormous pressure from Johnson",
        feedback: "Wilson never sent a single regular soldier to Vietnam. He needed US support for Rhodesian sanctions, and Americans wanted British involvement in Vietnam. He got Kosygin to agree to an American-approved peace plan, until Johnson changed his mind at the last minute."
    },
    {
        topic: "Wilson and Foreign Policy",
        question: "What was the Rhodesia Crisis and why did it embarrass Wilson?",
        options: ["Wilson successfully negotiated a peaceful transition to Black majority rule in Rhodesia by 1970", "Wilson met Smith aboard HMS Tiger and HMS Fearless - Smith agreed to terms both times, then rejected them at home", "Rhodesia agreed to Black majority rule in 1968 following effective British economic sanctions", "Wilson sent troops to Rhodesia to enforce sanctions, leading to a minor military conflict"],
        answer: "Wilson met Smith aboard HMS Tiger and HMS Fearless - Smith agreed to terms both times, then rejected them at home",
        feedback: "By mid-1966 Smith's regime had dug in - sanctions had evaporated as Rhodesia traded through Mozambique and South Africa. Wilson met Smith aboard HMS Tiger in 1966 and HMS Fearless in 1968 - both times Smith agreed to packages then rejected them. Sandbrook said it symbolised 'British government's fading reputation'."
    },
    {
        topic: "Wilson and Foreign Policy",
        question: "What was Healey's White Paper 1967 on defence?",
        options: ["It committed Britain to strengthening its NATO forces in Europe as its primary military role", "It announced a massive increase in defence spending to reassert British global power", "It announced Britain would develop its own nuclear deterrent independent of the US", "It announced withdrawal from Malaysia, Singapore and the Persian Gulf - Britain would cease to play a worldwide military role"],
        answer: "It announced withdrawal from Malaysia, Singapore and the Persian Gulf - Britain would cease to play a worldwide military role",
        feedback: "Healey's White Paper 1967 announced British troops would be pulled out of Malaysia, Singapore and the Persian Gulf within 10 years - Britain would cease to play a worldwide military role. This marked the end of Britain's pretensions as a global power."
    }
]
//navigator.serviceWorker.register('./sw.js');


onStart();
displayQ("britain");
document.getElementById("centre").style.display = "block";



//event listeners
document.getElementById("nextQButton").addEventListener("click", nextQuestion);
document.getElementById("op1").addEventListener("click", () => selectAnswer(0));
document.getElementById("op2").addEventListener("click", () => selectAnswer(1));
document.getElementById("op3").addEventListener("click", () => selectAnswer(2));
document.getElementById("op4").addEventListener("click", () => selectAnswer(3));

/*
const testInfoMD = `
###  Foreign Policy Flashcards

https://quizlet.com/user/kishanjudge/folders/foreign-policy-around-1890s?i=664bv4&x=1xqt

### 1890s  FP source Qs

https://pmt.physicsandmathstutor.com/download/History/A-level/Past-Papers/AQA/Component-1/QP/June%202024%20QP%20-%201K.pdf

https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-70411K-QP-JUN22-CR.PDF

https://revisionworld.com/sites/revisionworld.com/files/imce/AQA-70411K-QP-JUN16.PDF

https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-70421K-QP-NOV20-CR.PDF

https://pmt.physicsandmathstutor.com/download/History/A-level/Past-Papers/AQA/AS-Component-1/QP/June%202025%20QP%20-%201K.pdf

`


const testInfo = marked.parse(testInfoMD);
const bottom = document.getElementById("bottom");
 bottom.innerHTML = testInfo;
bottom.style.display = "block";

const techniquesc = `
<img width="559" height="377" alt="image" src="../testRevisionPage/USAtech.png">
`


const techsc = marked.parse(techniquesc);
const technique = document.getElementById("technique");
technique.innerHTML = techsc;
technique.style.display = "block";
*/