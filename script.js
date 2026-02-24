let interviewList = [];
let rejectedList = [];
let currentFilter = 'all';


// --- Count Elements ---
const totalCount = document.getElementById('total-count');
const interviewCount = document.getElementById('interview-count');
const rejectedCount = document.getElementById('rejected-count');

// --- Filter Buttons ---
const filterAllBtn = document.getElementById('filter-all');
const filterInterviewBtn = document.getElementById('filter-interview');
const filterRejectedBtn = document.getElementById('filter-rejected');

// --- Sections ---
const jobList = document.getElementById('job-list');
const filteredCard = document.getElementById('filtered-card');
const jobCountLabel = document.getElementById('job-count-label');

// --- Calculate & Update Counts ---
function calculateCount() {
    totalCount.innerText = jobList.children.length;
    interviewCount.innerText = interviewList.length;
    rejectedCount.innerText = rejectedList.length;
    jobCountLabel.innerText = jobList.children.length + ' jobs';
}

calculateCount();

// --- Toggle Filter Button Active Style ---
function toggleJobStatus(status) {
    // Reset all buttons
    filterAllBtn.classList.remove('bg-black', 'text-white');
    filterInterviewBtn.classList.remove('bg-black', 'text-white');
    filterRejectedBtn.classList.remove('bg-black', 'text-white');

    filterAllBtn.classList.add('bg-slate-200', 'text-slate-700');
    filterInterviewBtn.classList.add('bg-slate-200', 'text-slate-700');
    filterRejectedBtn.classList.add('bg-slate-200', 'text-slate-700');

    // Activate clicked button
    if (status === 'all') {
        filterAllBtn.classList.remove('bg-slate-200', 'text-slate-700');
        filterAllBtn.classList.add('bg-black', 'text-white');

        jobList.classList.remove('hidden');
        filteredCard.classList.add('hidden');
        filteredCard.innerHTML = '';

    } else if (status === 'interview') {
        filterInterviewBtn.classList.remove('bg-slate-200', 'text-slate-700');
        filterInterviewBtn.classList.add('bg-black', 'text-white');

        jobList.classList.add('hidden');
        filteredCard.classList.remove('hidden');
        renderInterview();

    } else if (status === 'rejected') {
        filterRejectedBtn.classList.remove('bg-slate-200', 'text-slate-700');
        filterRejectedBtn.classList.add('bg-black', 'text-white');

        jobList.classList.add('hidden');
        filteredCard.classList.remove('hidden');
        renderRejected();
    }

    currentFilter = status;
}

// --- Event Delegation on Main ---
document.querySelector('main').addEventListener('click', function (event) {

    // --- Interview Button ---
    if (event.target.classList.contains('job-card__btn--interview')) {
        const card = event.target.closest('.job-card');

        const jobName = card.querySelector('.jobName').innerText;
        const jobTitle = card.querySelector('.jobTitle').innerText;
        const jobLocation = card.querySelector('.jobLocation').innerText;
        const jobType = card.querySelector('.jobType').innerText;
        const jobSalary = card.querySelector('.jobSalary').innerText;
        const jobDesc = card.querySelector('.jobDesc').innerText;

        // Update status pill in DOM
        card.querySelector('.jobStatus').innerText = 'INTERVIEW';
        card.querySelector('.jobStatus').className = 'jobStatus job-card__status-pill inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700';
        card.dataset.status = 'interview';

        const jobInfo = { jobName, jobTitle, jobLocation, jobType, jobSalary, jobDesc, status: 'interview' };

        // Avoid duplicates
        const exists = interviewList.find(item => item.jobName === jobName);
        if (!exists) interviewList.push(jobInfo);

        // Remove from rejected if it was there
        rejectedList = rejectedList.filter(item => item.jobName !== jobName);

        // Re-render if currently on rejected filter
        if (currentFilter === 'rejected') renderRejected();

        calculateCount();
    }

    // --- Rejected Button ---
    else if (event.target.classList.contains('job-card__btn--rejected')) {
        const card = event.target.closest('.job-card');

        const jobName = card.querySelector('.jobName').innerText;
        const jobTitle = card.querySelector('.jobTitle').innerText;
        const jobLocation = card.querySelector('.jobLocation').innerText;
        const jobType = card.querySelector('.jobType').innerText;
        const jobSalary = card.querySelector('.jobSalary').innerText;
        const jobDesc = card.querySelector('.jobDesc').innerText;

        // Update status pill in DOM
        card.querySelector('.jobStatus').innerText = 'REJECTED';
        card.querySelector('.jobStatus').className = 'jobStatus job-card__status-pill inline-flex items-center rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-700';
        card.dataset.status = 'rejected';

        const jobInfo = { jobName, jobTitle, jobLocation, jobType, jobSalary, jobDesc, status: 'rejected' };

        // Avoid duplicates
        const exists = rejectedList.find(item => item.jobName === jobName);
        if (!exists) rejectedList.push(jobInfo);

        // Remove from interview if it was there
        interviewList = interviewList.filter(item => item.jobName !== jobName);

        // Re-render if currently on interview filter
        if (currentFilter === 'interview') renderInterview();

        calculateCount();
    }

    // --- Delete Button ---
    else if (event.target.classList.contains('job-card__delete')) {
        const card = event.target.closest('.job-card');
        const jobName = card.querySelector('.jobName').innerText;

        // Remove from both lists
        interviewList = interviewList.filter(item => item.jobName !== jobName);
        rejectedList = rejectedList.filter(item => item.jobName !== jobName);

        // Remove from DOM
        card.remove();

        // Re-render filtered view if active
        if (currentFilter === 'interview') renderInterview();
        else if (currentFilter === 'rejected') renderRejected();

        calculateCount();
    }
});

// --- Render Interview Cards ---
function renderInterview() {
    filteredCard.innerHTML = '';

    for (let job of interviewList) {
        let article = document.createElement('article');
        article.className = 'job-card flex items-start justify-between gap-4 rounded-xl border border-slate-100 bg-white px-6 py-5 shadow-sm';
        article.dataset.status = 'interview';

        article.innerHTML = `
            <div class="job-card__body space-y-3">
                <div class="job-card__header">
                    <h3 class="jobName job-card__company text-lg font-semibold text-slate-900">${job.jobName}</h3>
                    <p class="jobTitle job-card__role text-sm font-medium text-slate-500">${job.jobTitle}</p>
                </div>
                <div class="job-card__meta flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span class="jobLocation job-card__meta-item">${job.jobLocation}</span>
                    <span class="job-card__meta-sep h-1 w-1 rounded-full bg-slate-300"></span>
                    <span class="jobType job-card__meta-item">${job.jobType}</span>
                    <span class="job-card__meta-sep h-1 w-1 rounded-full bg-slate-300"></span>
                    <span class="jobSalary job-card__meta-item">${job.jobSalary}</span>
                </div>
                <div class="job-card__status-row flex items-center gap-3">
                    <span class="jobStatus job-card__status-pill inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">INTERVIEW</span>
                </div>
                <p class="jobDesc job-card__description text-sm leading-relaxed text-slate-600">${job.jobDesc}</p>
                <div class="job-card__actions flex flex-wrap gap-2">
                    <button class="job-card__btn job-card__btn--interview cursor-pointer rounded-md border border-emerald-500 bg-emerald-500 px-4 py-1.5 text-sm font-medium text-white">Interview</button>
                    <button class="job-card__btn job-card__btn--rejected cursor-pointer rounded-md border border-rose-500 bg-white px-4 py-1.5 text-sm font-medium text-rose-600">Rejected</button>
                </div>
            </div>
            <button class="job-card__delete mt-1 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-xs font-medium text-slate-400 hover:bg-slate-50">
                Delete
            </button>
        `;

        filteredCard.appendChild(article);
    }
}

// --- Render Rejected Cards ---
function renderRejected() {
    filteredCard.innerHTML = '';

    for (let job of rejectedList) {
        let article = document.createElement('article');
        article.className = 'job-card flex items-start justify-between gap-4 rounded-xl border border-slate-100 bg-white px-6 py-5 shadow-sm';
        article.dataset.status = 'rejected';

        article.innerHTML = `
            <div class="job-card__body space-y-3">
                <div class="job-card__header">
                    <h3 class="jobName job-card__company text-lg font-semibold text-slate-900">${job.jobName}</h3>
                    <p class="jobTitle job-card__role text-sm font-medium text-slate-500">${job.jobTitle}</p>
                </div>
                <div class="job-card__meta flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span class="jobLocation job-card__meta-item">${job.jobLocation}</span>
                    <span class="job-card__meta-sep h-1 w-1 rounded-full bg-slate-300"></span>
                    <span class="jobType job-card__meta-item">${job.jobType}</span>
                    <span class="job-card__meta-sep h-1 w-1 rounded-full bg-slate-300"></span>
                    <span class="jobSalary job-card__meta-item">${job.jobSalary}</span>
                </div>
                <div class="job-card__status-row flex items-center gap-3">
                    <span class="jobStatus job-card__status-pill inline-flex items-center rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-700">REJECTED</span>
                </div>
                <p class="jobDesc job-card__description text-sm leading-relaxed text-slate-600">${job.jobDesc}</p>
                <div class="job-card__actions flex flex-wrap gap-2">
                    <button class="job-card__btn job-card__btn--interview cursor-pointer rounded-md border border-emerald-500 bg-emerald-500 px-4 py-1.5 text-sm font-medium text-white">Interview</button>
                    <button class="job-card__btn job-card__btn--rejected cursor-pointer rounded-md border border-rose-500 bg-white px-4 py-1.5 text-sm font-medium text-rose-600">Rejected</button>
                </div>
            </div>
            <button class="job-card__delete mt-1 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-xs font-medium text-slate-400 hover:bg-slate-50">
                Delete
            </button>
        `;

        filteredCard.appendChild(article);
    }
}



