function F(name, type, fileName = name) {
    return {
        name,
        type,
        file: `flags/${type}/${fileName}.png`
    };
}

const state = {
    current: null,
    answered: new Set(),
    score: 0,
    mode: 'all',
    pool: []
};

const cities = [
    F('akita prefecture', 'cities'),
    F('chatham islands', 'cities'),
    F('hokkaido', 'cities'),
    F('jakarta', 'cities'),
    F('kyoto refecture', 'cities'),
    F('moscow', 'cities'),
    F('nagasaki', 'cities'),
    F('new delhi', 'cities'),
    F('osaka prefecture', 'cities'),
    F('seoul', 'cities'),
    F('shetland', 'cities'),
    F('sicily', 'cities'),
    F('tasmania', 'cities'),
    F('tierra del fuego', 'cities'),
    F('tokyo', 'cities'),
    F('yamaguchi', 'cities')
];

const countries = [
    F('afghanistan', 'countries'),
    F('albania', 'countries'),
    F('algeria', 'countries'),
    F('andorra', 'countries'),
    F('angola', 'countries'),
    F('anguilla', 'countries'),
    F('antarctica', 'countries'),
    F('antigua and barbuda', 'countries'),
    F('argentina', 'countries'),
    F('armenia', 'countries'),
    F('australia', 'countries'),
    F('austria', 'countries'),
    F('azerbaijan', 'countries'),
    F('bahamas', 'countries'),
    F('bahrain', 'countries'),
    F('bangladesh', 'countries'),
    F('barbados', 'countries'),
    F('belarus', 'countries'),
    F('belgium', 'countries'),
    F('belize', 'countries'),
    F('benin', 'countries'),
    F('bhutan', 'countries'),
    F('bolivia', 'countries'),
    F('bosnia and herzegovina', 'countries'),
    F('botswana', 'countries'),
    F('brazil', 'countries'),
    F('brunei', 'countries'),
    F('bulgaria', 'countries'),
    F('burkina faso', 'countries'),
    F('burundi', 'countries'),
    F('cambodia', 'countries'),
    F('cameroon', 'countries'),
    F('canada', 'countries'),
    F('cape verde', 'countries'),
    F('central african republic', 'countries'),
    F('chad', 'countries'),
    F('chile', 'countries'),
    F('china', 'countries'),
    F('colombia', 'countries'),
    F('comoros', 'countries'),
    F('costa rica', 'countries'),
    F('croatia', 'countries'),
    F('cuba', 'countries'),
    F('cyprus', 'countries'),
    F('czech republic', 'countries'),
    F('democratic peoples republic of korea', 'countries'),
    F('democratic republic of the congo', 'countries'),
    F('denmark', 'countries'),
    F('djibouti', 'countries'),
    F('dominica', 'countries'),
    F('dominican republic', 'countries'),
    F('east timor', 'countries'),
    F('ecuador', 'countries'),
    F('egypt', 'countries'),
    F('el salvador', 'countries'),
    F('equatorial guinea', 'countries'),
    F('eritrea', 'countries'),
    F('estonia', 'countries'),
    F('eswatini', 'countries'),
    F('ethiopia', 'countries'),
    F('fiji', 'countries'),
    F('finland', 'countries'),
    F('france', 'countries'),
    F('gabon', 'countries'),
    F('georgia', 'countries'),
    F('germany', 'countries'),
    F('ghana', 'countries'),
    F('greece', 'countries'),
    F('grenada', 'countries'),
    F('guatemala', 'countries'),
    F('guinea bissau', 'countries'),
    F('guinea', 'countries'),
    F('guyana', 'countries'),
    F('haiti', 'countries'),
    F('honduras', 'countries'),
    F('hungary', 'countries'),
    F('iceland', 'countries'),
    F('india', 'countries'),
    F('indonesia', 'countries'),
    F('iran', 'countries'),
    F('iraq', 'countries'),
    F('ireland', 'countries'),
    F('israel', 'countries'),
    F('italy', 'countries'),
    F('ivory coast', 'countries'),
    F('jamaica', 'countries'),
    F('japan', 'countries'),
    F('jordan', 'countries'),
    F('kazakhstan', 'countries'),
    F('kenya', 'countries'),
    F('kiribati', 'countries'),
    F('kosovo', 'countries'),
    F('kuwait', 'countries'),
    F('kyrgyzstan', 'countries'),
    F('laos', 'countries'),
    F('latvia', 'countries'),
    F('lebanon', 'countries'),
    F('lesotho', 'countries'),
    F('liberia', 'countries'),
    F('libya', 'countries'),
    F('liechtenstein', 'countries'),
    F('lithuania', 'countries'),
    F('luxembourg', 'countries'),
    F('macau', 'countries'),
    F('madagascar', 'countries'),
    F('malawi', 'countries'),
    F('malaysia', 'countries'),
    F('maldives', 'countries'),
    F('mali', 'countries'),
    F('malta', 'countries'),
    F('marshall islands', 'countries'),
    F('mauritania', 'countries'),
    F('mauritius', 'countries'),
    F('mexico', 'countries'),
    F('moldova', 'countries'),
    F('monaco', 'countries'),
    F('mongolia', 'countries'),
    F('montenegro', 'countries'),
    F('morocco', 'countries'),
    F('mozambique', 'countries'),
    F('myanmar', 'countries'),
    F('namibia', 'countries'),
    F('nauru', 'countries'),
    F('nepal', 'countries'),
    F('netherlands', 'countries'),
    F('new zealand', 'countries'),
    F('nicaragua', 'countries'),
    F('niger', 'countries'),
    F('nigeria', 'countries'),
    F('niue', 'countries'),
    F('north macedonia', 'countries'),
    F('norway', 'countries'),
    F('oman', 'countries'),
    F('pakistan', 'countries'),
    F('palau', 'countries'),
    F('palestine', 'countries'),
    F('panama', 'countries'),
    F('papua new guinea', 'countries'),
    F('paraguay', 'countries'),
    F('peru', 'countries'),
    F('philippines', 'countries'),
    F('poland', 'countries'),
    F('portugal', 'countries'),
    F('qatar', 'countries'),
    F('republic of korea', 'countries'),
    F('republic of the congo', 'countries'),
    F('romania', 'countries'),
    F('russia', 'countries'),
    F('rwanda', 'countries'),
    F('saint kitts and nevis', 'countries'),
    F('saint lucia', 'countries'),
    F('saint vincent and the grenadines', 'countries'),
    F('samoa', 'countries'),
    F('san marino', 'countries'),
    F('sao tome and principe', 'countries'),
    F('saudi arabia', 'countries'),
    F('scotland', 'countries'),
    F('senegal', 'countries'),
    F('serbia', 'countries'),
    F('seychelles', 'countries'),
    F('sierra leone', 'countries'),
    F('singapore', 'countries'),
    F('slovakia', 'countries'),
    F('slovenia', 'countries'),
    F('solomon islands', 'countries'),
    F('somalia', 'countries'),
    F('south africa', 'countries'),
    F('south sudan', 'countries'),
    F('spain', 'countries'),
    F('sri lanka', 'countries'),
    F('sudan', 'countries'),
    F('suriname', 'countries'),
    F('sweden', 'countries'),
    F('switzerland', 'countries'),
    F('syria', 'countries'),
    F('taiwan', 'countries'),
    F('tajikistan', 'countries'),
    F('tanzania', 'countries'),
    F('thailand', 'countries'),
    F('the federated states of micronesia', 'countries'),
    F('the gambia', 'countries'),
    F('togo', 'countries'),
    F('tonga', 'countries'),
    F('trinidad and tobago', 'countries'),
    F('tunisia', 'countries'),
    F('turkey', 'countries'),
    F('turkmenistan', 'countries'),
    F('tuvalu', 'countries'),
    F('uganda', 'countries'),
    F('ukraine', 'countries'),
    F('united arab emirates', 'countries'),
    F('united kingdom', 'countries'),
    F('united states of america', 'countries'),
    F('uruguay', 'countries'),
    F('uzbekistan', 'countries'),
    F('vanuatu', 'countries'),
    F('vatican city', 'countries'),
    F('venezuela', 'countries'),
    F('vietnam', 'countries'),
    F('wales', 'countries'),
    F('yemen', 'countries'),
    F('zambia', 'countries'),
    F('zimbabwe', 'countries')
];

const organizations = [
    F('association of southeast asian nations', 'organizations'),
    F('north american vexillological association', 'organizations'),
    F('organization of turkic states', 'organizations'),
    F('south asian association for regional cooperation', 'organizations')
];

const regions = [
    F('abkhazia', 'regions'),
    F('aland islands', 'regions'),
    F('andalusia', 'regions'),
    F('artsakh', 'regions'),
    F('barotseland', 'regions'),
    F('basque country', 'regions'),
    F('bavaria', 'regions'),
    F('bougainville', 'regions'),
    F('brittany', 'regions'),
    F('cascadia', 'regions'),
    F('catalonia', 'regions'),
    F('chechnya', 'regions'),
    F('crimea', 'regions'),
    F('dagestan', 'regions'),
    F('darfur', 'regions'),
    F('england', 'regions'),
    F('federal dependencies of venezuela', 'regions'),
    F('first east turkestan republic', 'regions'),
    F('flanders', 'regions'),
    F('friesland', 'regions'),
    F('galicia', 'regions'),
    F('hirshabelle', 'regions'),
    F('hong kong', 'regions'),
    F('inner mongolian peoples party', 'regions'),
    F('kaliningrad', 'regions'),
    F('kurdistan', 'regions'),
    F('la palma', 'regions'),
    F('madeira', 'regions'),
    F('mallorca', 'regions'),
    F('melilla', 'regions'),
    F('menorca', 'regions'),
    F('north karelia', 'regions'),
    F('northern cyprus', 'regions'),
    F('northern ireland', 'regions'),
    F('nueva esparta', 'regions'),
    F('occitania', 'regions'),
    F('quebec', 'regions'),
    F('republic of karelia', 'regions'),
    F('saba', 'regions'),
    F('san andres providencia and santa catalina', 'regions'),
    F('sapmi', 'regions'),
    F('sardinia', 'regions'),
    F('second east turkestan republic', 'regions'),
    F('somaliland', 'regions'),
    F('south ossetia', 'regions'),
    F('south tyrol', 'regions'),
    F('taliban', 'regions'),
    F('tatarstan', 'regions'),
    F('tibet', 'regions'),
    F('transnistria', 'regions'),
    F('veneto', 'regions'),
    F('wallonia', 'regions'),
    F('west papua', 'regions'),
    F('western sahara', 'regions'),
    F('xinjiang', 'regions'),
    F('yettishar', 'regions')
];

const states = [
    F('alabama', 'states'),
    F('alaska', 'states'),
    F('arizona', 'states'),
    F('arkansas', 'states'),
    F('california', 'states'),
    F('colorado', 'states'),
    F('connecticut', 'states'),
    F('delaware', 'states'),
    F('district of columbia', 'states'),
    F('florida', 'states'),
    F('georgia', 'states'),
    F('hawaii', 'states'),
    F('idaho', 'states'),
    F('illinois', 'states'),
    F('indiana', 'states'),
    F('iowa', 'states'),
    F('kansas', 'states'),
    F('kentucky', 'states'),
    F('louisiana', 'states'),
    F('maine', 'states'),
    F('maryland', 'states'),
    F('massachusetts', 'states'),
    F('michigan', 'states'),
    F('minnesota', 'states'),
    F('mississippi', 'states'),
    F('missouri', 'states'),
    F('montana', 'states'),
    F('nebraska', 'states'),
    F('nevada', 'states'),
    F('new hampshire', 'states'),
    F('new jersey', 'states'),
    F('new mexico', 'states'),
    F('new york', 'states'),
    F('north carolina', 'states'),
    F('north dakota', 'states'),
    F('ohio', 'states'),
    F('oklahoma', 'states'),
    F('oregon', 'states'),
    F('pennsylvania', 'states'),
    F('rhode island', 'states'),
    F('south carolina', 'states'),
    F('south dakota', 'states'),
    F('tennessee', 'states'),
    F('texas', 'states'),
    F('utah', 'states'),
    F('vermont', 'states'),
    F('virginia', 'states'),
    F('washington', 'states'),
    F('west virginia', 'states'),
    F('wisconsin', 'states', 'wisonsin'),
    F('wyoming', 'states')
];

const territories = [
    F('akrotiri', 'territories'),
    F('alderney', 'territories'),
    F('american samoa', 'territories'),
    F('aruba', 'territories'),
    F('ascension island', 'territories'),
    F('azores', 'territories'),
    F('bali', 'territories'),
    F('bermuda', 'territories'),
    F('bonaire', 'territories'),
    F('british antarctic territory', 'territories'),
    F('british virgin islands', 'territories'),
    F('canary islands', 'territories'),
    F('cayman islands', 'territories'),
    F('ceuta', 'territories'),
    F('chagos archipelago', 'territories'),
    F('christmas island', 'territories'),
    F('clipperton island', 'territories'),
    F('cocos islands', 'territories'),
    F('cook islands', 'territories'),
    F('corsica', 'territories'),
    F('curacao', 'territories'),
    F('dhekelia garrison', 'territories'),
    F('easter island', 'territories'),
    F('falkland islands', 'territories'),
    F('faroe islands', 'territories'),
    F('french guiana', 'territories'),
    F('french polynesia', 'territories'),
    F('french southern and antarctic lands', 'territories'),
    F('galapagos', 'territories'),
    F('gibraltar', 'territories'),
    F('greenland', 'territories'),
    F('guadeloupe', 'territories'),
    F('guam', 'territories'),
    F('guernsey', 'territories'),
    F('howland baker jarvis islands', 'territories'),
    F('indian ocean territory', 'territories'),
    F('isle of man', 'territories'),
    F('jersey', 'territories'),
    F('johnston atoll', 'territories'),
    F('juan fernandez islands', 'territories'),
    F('kingman reef', 'territories'),
    F('lord howe island', 'territories'),
    F('martinique', 'territories'),
    F('mayotte', 'territories'),
    F('montserrat', 'territories'),
    F('navassa island', 'territories'),
    F('new caledonia', 'territories'),
    F('norfolk island', 'territories'),
    F('northern mariana islands', 'territories'),
    F('ogasawara islands', 'territories'),
    F('orkney', 'territories'),
    F('palmyra atoll', 'territories'),
    F('pitcairn islands', 'territories'),
    F('prince edward island', 'territories'),
    F('puerto rico', 'territories'),
    F('reunion', 'territories'),
    F('saint barthelemy', 'territories'),
    F('saint helena', 'territories'),
    F('saint martin', 'territories'),
    F('saint pierre and miquelon', 'territories'),
    F('sark', 'territories'),
    F('sint eustatius', 'territories'),
    F('sint maarten', 'territories'),
    F('south georgia and the south sandwich islands', 'territories'),
    F('swains island', 'territories'),
    F('tokelau', 'territories'),
    F('tristan da cunha', 'territories'),
    F('turks and caicos islands', 'territories'),
    F('us virgin islands', 'territories'),
    F('volcano islands', 'territories'),
    F('wake island', 'territories'),
    F('wallis and futuna', 'territories')
];


const prideFlags = [
    F('aromantic', 'pride'),
    F('asexual', 'pride'),
    F('bisexual', 'pride'),
    F('demisexual', 'pride'),
    F('gay men', 'pride'),
    F('genderfluid', 'pride'),
    F('intergender', 'pride'),
    F('intersex inclusive progress', 'pride'),
    F('intersex', 'pride'),
    F('lesbian', 'pride'),
    F('non binary', 'pride'),
    F('omnisexual', 'pride'),
    F('pansexual', 'pride'),
    F('polyamory', 'pride'),
    F('straight ally', 'pride'),
    F('transgender', 'pride')
];


const fictional = [
    // Add future files like this:
    // F('gondor', 'fictional')
];

const CATEGORY_CONFIG = {
    all: {
        label: 'All flags',
        pool: () => [
            ...cities,
            ...countries,
            ...territories,
            ...states,
            ...regions,
            ...prideFlags,
            ...organizations,
            ...fictional
        ]
    },
    countries: { label: 'Countries', pool: () => countries },
    territories: { label: 'Territories', pool: () => territories },
    regions: { label: 'Regions', pool: () => regions },
    states: { label: 'States', pool: () => states },
    cities: { label: 'Cities', pool: () => cities },
    pride: { label: 'Pride flags', pool: () => prideFlags },
    organizations: { label: 'Organizations', pool: () => organizations },
    fictional: { label: 'Fictional flags', pool: () => fictional }
};

const elements = {
    form: document.getElementById('guessForm'),
    input: document.getElementById('input'),
    flagBox: document.getElementById('flagBox'),
    result: document.getElementById('result'),
    flagNumber: document.getElementById('flagNumber'),
    flagTotal: document.getElementById('flagTotal'),
    progressBar: document.getElementById('progressBar'),
    categoryBadge: document.getElementById('categoryBadge'),
    modeCount: document.getElementById('modeCount'),
    modeButtons: document.querySelectorAll('.mode-button'),
    submitButton: document.querySelector('#guessForm button')
};

function pick() {
    const remaining = state.pool.filter(flag => !state.answered.has(flag.file));
    return remaining[Math.floor(Math.random() * remaining.length)];
}

function load() {
    if (!state.pool.length) {
        showEmptyMode();
        return;
    }

    if (state.answered.size === state.pool.length) {
        endGame();
        return;
    }

    state.current = pick();
    state.answered.add(state.current.file);

    elements.flagBox.innerHTML = `
        <img id="flagImg" src="${state.current.file}" alt="Flag to guess">
    `;

    elements.input.value = '';
    elements.result.textContent = '';
    elements.result.className = '';
    elements.categoryBadge.textContent = state.current.type;

    updateProgress();
}

function updateProgress() {
    elements.flagNumber.innerText = state.answered.size;
    elements.flagTotal.innerText = state.pool.length;
    elements.progressBar.style.width = `${(state.answered.size / state.pool.length) * 100}%`;
    elements.modeCount.innerText = `${state.pool.length} ${state.pool.length === 1 ? 'flag' : 'flags'}`;
}

function submitGuess(event) {
    event.preventDefault();

    if (!state.current) {
        return;
    }

    const guess = normalize(elements.input.value);
    const answer = normalize(state.current.name);

    if (!guess) {
        showResult('Make a guess first.', 'is-wrong');
        return;
    }

    if (guess === answer) {
        state.score += 1;
        showResult('Correct.', 'is-correct');
        load();
    } else {
        showResult(`Answer: ${titleCase(state.current.name)}`, 'is-wrong');
    }
}

function showResult(message, className) {
    elements.result.textContent = message;
    elements.result.className = className;
}

function normalize(value) {
    return value
        .trim()
        .toLowerCase()
        .replace(/&/g, 'and')
        .replace(/[^a-z0-9]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function titleCase(value) {
    return value.replace(/\b[a-z]/g, letter => letter.toUpperCase());
}

function switchMode(mode) {
    const config = CATEGORY_CONFIG[mode] || CATEGORY_CONFIG.all;

    state.mode = mode;
    state.pool = config.pool();
    state.answered = new Set();
    state.score = 0;
    state.current = null;

    elements.categoryBadge.textContent = config.label;
    elements.modeButtons.forEach(button => {
        button.classList.toggle('is-active', button.dataset.mode === mode);
    });

    elements.input.disabled = false;
    elements.submitButton.disabled = false;
    elements.input.value = '';
    elements.result.textContent = '';
    elements.result.className = '';

    load();
}

function showEmptyMode() {
    const label = CATEGORY_CONFIG[state.mode].label;

    elements.flagBox.innerHTML = `
        <div class="empty-message">
            No ${label.toLowerCase()} added yet.
        </div>
    `;
    elements.flagNumber.innerText = '0';
    elements.flagTotal.innerText = '0';
    elements.progressBar.style.width = '0%';
    elements.modeCount.innerText = '0 flags';
    elements.input.disabled = true;
    elements.submitButton.disabled = true;
    showResult(`Add files to flags/${state.mode}/ and entries to ${getArrayName(state.mode)}.`, 'is-wrong');
}

function getArrayName(mode) {
    const names = {
        pride: 'prideFlags',
        organizations: 'organizations',
        fictional: 'fictional'
    };

    return names[mode] || mode;
}

function endGame() {
    elements.flagBox.innerHTML = '<div class="complete-message">Challenge complete</div>';
    elements.input.disabled = true;
    elements.submitButton.disabled = true;
    showResult(`Final score: ${state.score} / ${state.pool.length}`, 'is-correct');
}

elements.form.addEventListener('submit', submitGuess);
elements.modeButtons.forEach(button => {
    button.addEventListener('click', () => switchMode(button.dataset.mode));
});

switchMode('all');
