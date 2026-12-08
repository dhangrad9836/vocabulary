/* ------------------------------------------------------------------
   Word list
   ------------------------------------------------------------------
   Each chapter holds 10 entries in this field order:

     [ word, part of speech, pronunciation, definition,
       synonyms ("·" separated), example sentence ]

   Edit freely. The app reads whatever is here, so you can swap in the
   exact words from your copy of the book: keep one chapter entry per
   chapter and one word entry per word, and everything (progress,
   quizzes, speaking drills) updates automatically.
------------------------------------------------------------------- */

window.VOCAB = {
  chapters: [
    {
      id: 1,
      title: "Reasoning & Judgment",
      words: [
        ["cogent", "adj.", "KOH-juhnt", "clear, logical, and convincing", "persuasive · compelling · lucid", "Her cogent argument won over even the skeptics on the committee."],
        ["specious", "adj.", "SPEE-shuhs", "seeming reasonable but actually false", "misleading · fallacious · plausible-sounding", "The proposal looked sound, but a specious assumption sat at its core."],
        ["lucid", "adj.", "LOO-sid", "expressed clearly and easy to follow", "clear · coherent · intelligible", "His lucid explanation made the tax code almost enjoyable."],
        ["tenable", "adj.", "TEN-uh-buhl", "able to be defended against objection", "defensible · supportable · sound", "No tenable case could be made for cutting the safety budget."],
        ["fallacious", "adj.", "fuh-LAY-shuhs", "based on a mistaken belief or faulty logic", "erroneous · flawed · unsound", "The ad leaned on a fallacious claim about the product's speed."],
        ["astute", "adj.", "uh-STOOT", "sharp in judgment and quick to see what matters", "shrewd · perceptive · canny", "An astute reader notices the contradiction on page two."],
        ["discerning", "adj.", "dih-SUR-ning", "showing unusually good judgment", "perceptive · discriminating · judicious", "A discerning buyer asks about the warranty, not the packaging."],
        ["spurious", "adj.", "SPYOOR-ee-uhs", "not genuine; false in nature", "fake · bogus · counterfeit", "The report was pulled after a spurious statistic went viral."],
        ["cogitate", "v.", "KAH-jih-tayt", "to think deeply and at length", "ponder · deliberate · ruminate", "Give me a day to cogitate on the offer before I answer."],
        ["conjecture", "n.", "kuhn-JEK-chur", "a conclusion reached without firm evidence", "guess · speculation · surmise", "Until the data arrive, any explanation is pure conjecture."]
      ]
    },
    {
      id: 2,
      title: "Praise & Blame",
      words: [
        ["extol", "v.", "ik-STOHL", "to praise enthusiastically", "glorify · acclaim · celebrate", "Critics extol the novel's ending as its finest chapter."],
        ["laud", "v.", "LAWD", "to praise highly, often publicly", "praise · commend · hail", "The mayor will laud the volunteers at tonight's ceremony."],
        ["vituperative", "adj.", "vy-TOO-puh-ruh-tiv", "bitterly abusive in language", "scathing · venomous · caustic", "The review was vituperative, attacking the author rather than the book."],
        ["castigate", "v.", "KAS-tih-gayt", "to criticize or punish severely", "rebuke · reprimand · chastise", "The board will castigate the manager for hiding the losses."],
        ["deride", "v.", "dih-RYD", "to mock or laugh at with contempt", "ridicule · scorn · jeer at", "Early reviewers deride every idea that later becomes standard."],
        ["laudatory", "adj.", "LAW-duh-tor-ee", "full of praise", "admiring · flattering · complimentary", "The obituary was unusually laudatory for a man so private."],
        ["censure", "v.", "SEN-shur", "to express formal, public disapproval", "condemn · denounce · reproach", "Senators from both parties censure the leaked memo's author."],
        ["eulogize", "v.", "YOO-luh-jyz", "to praise someone highly, especially after death", "pay tribute to · honor · memorialize", "At the funeral, her old coach rose to eulogize her generosity."],
        ["denigrate", "v.", "DEN-ih-grayt", "to criticize unfairly or belittle", "disparage · belittle · run down", "Do not denigrate your own work in the first draft."],
        ["approbation", "n.", "ap-ruh-BAY-shun", "approval or official praise", "endorsement · commendation · acclaim", "She wrote for years without a word of approbation from her peers."]
      ]
    },
    {
      id: 3,
      title: "Power & Influence",
      words: [
        ["hegemony", "n.", "hih-JEM-uh-nee", "dominance of one group or power over others", "dominance · supremacy · ascendancy", "The firm's hegemony over the market lasted a decade."],
        ["ubiquitous", "adj.", "yoo-BIK-wih-tuhs", "present or found everywhere", "omnipresent · pervasive · universal", "The brand's logo is now ubiquitous on city rooftops."],
        ["potent", "adj.", "POHT-nt", "having great power, influence, or effect", "powerful · forceful · effective", "That is a potent metaphor for how institutions fail."],
        ["preeminent", "adj.", "pree-EM-uh-nent", "surpassing all others in a field", "foremost · leading · paramount", "She is the preeminent historian of the period."],
        ["leverage", "v.", "LEV-ur-ij", "to use something to maximum advantage", "exploit · capitalize on · harness", "They leverage their alumni network to open doors."],
        ["subjugate", "v.", "SUB-juh-gayt", "to bring under control or domination", "subdue · conquer · overpower", "The regime tried to subjugate the press and failed."],
        ["formidable", "adj.", "FOR-mih-duh-buhl", "inspiring respect or fear by size or skill", "daunting · imposing · redoubtable", "A formidable debater, she never raises her voice."],
        ["pervasive", "adj.", "pur-VAY-siv", "spreading through every part of something", "widespread · rife · omnipresent", "A pervasive sense of urgency filled the newsroom."],
        ["clout", "n.", "KLOWT", "influence or power, especially in public life", "influence · sway · pull", "The union's clout decided the vote."],
        ["ascendant", "adj.", "uh-SEN-duhnt", "rising in power or influence", "on the rise · growing · dominant", "The ascendant faction rewrote the party's platform."]
      ]
    },
    {
      id: 4,
      title: "Truth & Deception",
      words: [
        ["duplicity", "n.", "doo-PLISS-ih-tee", "deceitful double-dealing", "deceit · treachery · two-facedness", "The merger collapsed once the duplicity came to light."],
        ["subterfuge", "n.", "SUB-tur-fyooj", "a trick or lie used to reach a goal", "deception · ruse · trickery", "He gained the file by subterfuge, not by asking."],
        ["candor", "n.", "KAN-dur", "honest, direct openness", "frankness · forthrightness · bluntness", "Her candor about the failed launch earned trust."],
        ["dissemble", "v.", "dih-SEM-buhl", "to hide one's real motives or feelings", "pretend · disguise · dissimulate", "He learned to dissemble whenever the auditors appeared."],
        ["veracity", "n.", "vuh-RAS-ih-tee", "truthfulness; accuracy", "truth · honesty · accuracy", "No one doubted the veracity of the photographs."],
        ["obfuscate", "v.", "OB-fuh-skayt", "to make something unclear on purpose", "muddle · cloud · obscure", "The memo seems written to obfuscate rather than explain."],
        ["prevaricate", "v.", "prih-VAR-ih-kayt", "to avoid telling the truth plainly", "equivocate · hedge · dodge", "Asked about the delay, the director began to prevaricate."],
        ["feign", "v.", "FAYN", "to pretend to have or feel something", "simulate · affect · fake", "Try as he might, he could not feign interest in the meeting."],
        ["mendacious", "adj.", "men-DAY-shuhs", "given to lying; untrue", "dishonest · untruthful · deceitful", "The mendacious ad promised results no one had achieved."],
        ["unassailable", "adj.", "un-uh-SAY-luh-buhl", "impossible to challenge or attack", "irrefutable · airtight · undeniable", "Their data set is the most unassailable part of the case."]
      ]
    },
    {
      id: 5,
      title: "Conflict & Compromise",
      words: [
        ["implacable", "adj.", "im-PLAK-uh-buhl", "impossible to calm or satisfy", "unrelenting · relentless · unforgiving", "The implacable critic panned everything she wrote."],
        ["intransigent", "adj.", "in-TRAN-sih-juhnt", "refusing to compromise", "adamant · unbending · inflexible", "The intransigent negotiator walked out twice."],
        ["conciliatory", "adj.", "kuhn-SIL-ee-uh-tor-ee", "meant to soothe or win someone over", "appeasing · mollifying · placating", "He offered a conciliatory note after the shouting stopped."],
        ["belligerent", "adj.", "buh-LIJ-ur-uhnt", "aggressively hostile", "hostile · combative · pugnacious", "A belligerent driver honked through the whole crossing."],
        ["truculent", "adj.", "TRUK-yuh-luhnt", "quick to argue or pick a fight", "defiant · aggressive · surly", "The truculent teenager answered every question with a sneer."],
        ["mollify", "v.", "MAH-luh-fy", "to soothe someone's anger", "appease · pacify · calm", "A refund did little to mollify the frustrated customers."],
        ["antagonize", "v.", "an-TAG-uh-nyz", "to provoke hostility in someone", "provoke · alienate · needle", "There is no reason to antagonize the one ally you have."],
        ["placate", "v.", "PLAY-kayt", "to make someone less angry by yielding", "soothe · pacify · propitiate", "Managers placate the client with promises instead of fixes."],
        ["amicable", "adj.", "AM-ih-kuh-buhl", "friendly and free of quarrels", "cordial · harmonious · congenial", "They reached an amicable split of the business."],
        ["recalcitrant", "adj.", "rih-KAL-sih-truhnt", "stubbornly resistant to authority", "defiant · unruly · obdurate", "The recalcitrant witness refused to answer again."]
      ]
    },
    {
      id: 6,
      title: "Too Much, Too Little",
      words: [
        ["plethora", "n.", "PLETH-ur-uh", "a large or excessive amount", "abundance · glut · excess", "A plethora of options made the decision harder."],
        ["paucity", "n.", "PAW-sih-tee", "scarcity; a shortage", "dearth · scarcity · scantiness", "The paucity of evidence worried the judge."],
        ["copious", "adj.", "KOH-pee-uhs", "plentiful in supply", "abundant · ample · profuse", "She took copious notes during every lecture."],
        ["myriad", "adj.", "MIR-ee-uhd", "countless; extremely many", "innumerable · countless · manifold", "The city hides myriad stories behind its postcard skyline."],
        ["dearth", "n.", "DURTH", "an inadequate supply; scarcity", "shortage · lack · paucity", "There is a dearth of affordable housing downtown."],
        ["infinitesimal", "adj.", "in-fin-ih-TES-ih-muhl", "so small as to be almost nothing", "minuscule · negligible · microscopic", "The effect was infinitesimal but statistically real."],
        ["exorbitant", "adj.", "ig-ZOR-bih-tuhnt", "unreasonably high in price", "extortionate · steep · inflated", "They paid an exorbitant fee for two hours of advice."],
        ["profusion", "n.", "pruh-FYOO-zhun", "an abundant outpouring of something", "abundance · wealth · riot", "A profusion of wildflowers covered the burn scar."],
        ["scant", "adj.", "SKANT", "barely enough; not quite adequate", "meager · sparse · limited", "With scant notice, the team shipped something rough."],
        ["surfeit", "n.", "SUR-fit", "an excessive amount, especially of food", "glut · excess · overflow", "The holiday table offered a surfeit of pies."]
      ]
    },
    {
      id: 7,
      title: "Change & Permanence",
      words: [
        ["ephemeral", "adj.", "ih-FEM-ur-uhl", "lasting a very short time", "fleeting · transient · momentary", "Fame of that kind is usually ephemeral."],
        ["immutable", "adj.", "ih-MYOO-tuh-buhl", "never changing", "fixed · unchangeable · permanent", "Some see the market as an immutable force of nature."],
        ["transient", "adj.", "TRAN-see-uhnt", "lasting only briefly", "temporary · passing · fleeting", "The relief was transient but real."],
        ["metamorphosis", "n.", "met-uh-MOR-fuh-sis", "a complete change of form or character", "transformation · conversion · rebirth", "The block's metamorphosis took fifteen years."],
        ["ossify", "v.", "AH-suh-fy", "to become rigid and unwilling to change", "harden · stiffen · fossilize", "Good habits ossify into identity if you let them."],
        ["nascent", "adj.", "NAY-suhnt", "just beginning to exist or develop", "emerging · budding · incipient", "The nascent industry had no rules yet."],
        ["perpetual", "adj.", "pur-PECH-oo-uhl", "never ending or never changing", "ceaseless · constant · endless", "The project was in perpetual revision."],
        ["vacillate", "v.", "VAS-ih-layt", "to waver between choices", "waver · dither · oscillate", "Do not vacillate; pick a direction and defend it."],
        ["wane", "v.", "WAYN", "to grow weaker or smaller", "diminish · fade · subside", "Public patience will wane if the answers stop coming."],
        ["inexorable", "adj.", "in-EK-sur-uh-buhl", "impossible to stop or turn aside", "unstoppable · relentless · inescapable", "The tide of paperwork was inexorable."]
      ]
    },
    {
      id: 8,
      title: "Mood & Temperament",
      words: [
        ["equanimity", "n.", "ee-kwuh-NIM-ih-tee", "calmness under pressure", "composure · poise · serenity", "She handled the hostile questions with equanimity."],
        ["petulant", "adj.", "PECH-uh-luhnt", "childishly sulky or irritable", "sulky · peevish · pouty", "A petulant email at midnight helped no one."],
        ["sanguine", "adj.", "SANG-gwin", "cheerfully optimistic", "hopeful · buoyant · confident", "He stayed sanguine about the delayed shipment."],
        ["morose", "adj.", "muh-ROHS", "gloomy and withdrawn", "sullen · glum · sour", "The morose silence at dinner worried his sister."],
        ["ebullient", "adj.", "ih-BOOL-yuhnt", "overflowing with energy and cheer", "exuberant · buoyant · effervescent", "Her ebullient announcement filled the hallway."],
        ["trepidation", "n.", "trep-ih-DAY-shun", "nervous fear about what may come", "apprehension · misgiving · unease", "He opened the results with trepidation."],
        ["languid", "adj.", "LANG-gwid", "slow and relaxed, with little energy", "listless · sluggish · leisurely", "The languid afternoon stretched past four."],
        ["irascible", "adj.", "ih-RAS-uh-buhl", "easily angered", "testy · choleric · short-tempered", "Their irascible neighbor complained about the leaves again."],
        ["elation", "n.", "ih-LAY-shun", "a feeling of great happiness", "euphoria · jubilation · delight", "Relief came first, then pure elation."],
        ["despondent", "adj.", "dih-SPON-duhnt", "in low spirits from lost hope", "dejected · disheartened · despairing", "The despondent crew needed a win."]
      ]
    },
    {
      id: 9,
      title: "Speaking & Persuading",
      words: [
        ["eloquent", "adj.", "EL-uh-kwuhnt", "fluent, vivid, and persuasive in speech", "articulate · expressive · silver-tongued", "Her eloquent closing had jurors crying."],
        ["taciturn", "adj.", "TAS-ih-turn", "habitually reserved and saying little", "reticent · reserved · tight-lipped", "A taciturn man, he let his work speak."],
        ["loquacious", "adj.", "loh-KWAY-shuhs", "very talkative", "garrulous · chatty · voluble", "Our loquacious host never let a silence stand."],
        ["rhetorical", "adj.", "rih-TOR-ih-kuhl", "intended to persuade or impress rather than to answer", "oratorical · persuasive · showy", "That was a rhetorical question, not an invitation."],
        ["articulate", "v.", "ar-TIK-yuh-layt", "to express a thought clearly in words", "express · voice · phrase", "Few managers can articulate the strategy in one sentence."],
        ["verbose", "adj.", "vur-BOHS", "using far more words than needed", "wordy · long-winded · prolix", "The verbose report buried one finding in thirty pages."],
        ["garrulous", "adj.", "GAIR-uh-luhs", "excessively talkative, often about trivia", "chatty · babbling · talkative", "The garrulous barber knew everyone's business."],
        ["succinct", "adj.", "suk-SINGKT", "brief and clearly stated", "concise · pithy · terse", "Write a succinct summary before the meeting."],
        ["invective", "n.", "in-VEK-tiv", "harsh, abusive language", "abuse · vitriol · vituperation", "The comments section collapsed into invective."],
        ["pontificate", "v.", "pon-TIF-ih-kayt", "to speak in a pompous, opinionated way", "lecture · declaim · moralize", "He will pontificate about coffee for an hour if you let him."]
      ]
    },
    {
      id: 10,
      title: "Character & Integrity",
      words: [
        ["rectitude", "n.", "REK-tih-tood", "moral uprightness in conduct", "integrity · honesty · virtue", "Her rectitude cost her the deal and kept her reputation."],
        ["probity", "n.", "PROH-bih-tee", "strong moral integrity, especially in public life", "honesty · principle · uprightness", "The commission was chosen for its probity, not its politics."],
        ["scrupulous", "adj.", "SKROO-pyuh-luhs", "careful and morally exact", "meticulous · principled · conscientious", "A scrupulous editor checks every quotation."],
        ["venal", "adj.", "VEE-nuhl", "open to bribery; corrupt", "corrupt · bribable · mercenary", "The venal inspector approved anything with cash attached."],
        ["magnanimous", "adj.", "mag-NAN-ih-muhs", "generous, especially toward a rival", "generous · forgiving · noble", "She was magnanimous in victory and quiet in defeat."],
        ["parsimonious", "adj.", "par-sih-MOH-nee-uhs", "extremely unwilling to spend", "stingy · miserly · tightfisted", "The parsimonious owner refused new chairs for a decade."],
        ["altruistic", "adj.", "al-troo-IS-tik", "selflessly concerned for others", "selfless · charitable · unselfish", "Donating the prize money was a genuinely altruistic act."],
        ["perfidious", "adj.", "pur-FID-ee-uhs", "deceitful and disloyal", "treacherous · faithless · double-crossing", "The perfidious partner sold the plans to a rival."],
        ["pragmatic", "adj.", "prag-MAT-ik", "practical rather than idealistic", "practical · realistic · hardheaded", "A pragmatic fix beats a perfect plan that never ships."],
        ["conscientious", "adj.", "kon-shee-EN-shuhs", "thorough and careful about doing right", "diligent · principled · exacting", "She is the most conscientious proofreader in the office."]
      ]
    }
  ]
};

/* Turn each tuple into a named object so the rest of the app stays readable. */
window.VOCAB.chapters.forEach(function (ch) {
  ch.words = ch.words.map(function (row) {
    return {
      word: row[0],
      pos: row[1],
      say: row[2],
      def: row[3],
      syn: row[4].split("·").map(function (s) { return s.trim(); }).filter(Boolean),
      ex: row[5]
    };
  });
});
