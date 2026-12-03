import { Head, Link } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import SeoHead from '@/Components/SeoHead';

// Change the shop link here and it updates every "Get the book" button on the page.
const BOOK_URL = 'https://www.amazon.com/dp/B0HM6ZSN9T';
const WISHLIST_URL = 'https://www.amazon.ae/hz/wishlist/ls/363MA77RM60UE';
const CONTACT_EMAIL = 'info@dubaistreetkitties.ae';

const bookJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: 'The Girl with the Cowboy Hat Who Rescues Cats',
    author: { '@type': 'Person', name: 'Dina Taji' },
    isbn: '9798998396212',
    typicalAgeRange: '4-',
    inLanguage: 'en',
    bookFormat: ['https://schema.org/Hardcover', 'https://schema.org/Paperback', 'https://schema.org/EBook'],
    image: 'https://www.dubaistreetkitties.com/images/book/book-cover-front.jpg',
    url: 'https://www.dubaistreetkitties.com/book',
    offers: { '@type': 'Offer', url: BOOK_URL, availability: 'https://schema.org/InStock' },
};

const script = 'font-script';

const characters = [
    {
        img: '/images/book/growing-up.jpg',
        alt: 'Illustration: the girl growing up with Tootsie',
        name: 'Tootsie',
        text: 'The fluffy gray shelter kitten with blue eyes. Her first best friend, and the one who teaches her that caring is a job you do every day.',
    },
    {
        img: '/images/book/mom-hat.jpg',
        alt: "Illustration: Mom placing her old cowboy hat on her daughter's head",
        name: "Mom's cowboy hat",
        text: 'The hat Mom wore the day she met Dad. Before the family moves to Dubai, she gives it to her daughter, along with a wish.',
    },
    {
        img: '/images/book/mishmish.jpg',
        alt: 'Illustration: Mish Mish, a ginger kitten, climbing a tree',
        name: 'Mish Mish',
        text: 'A ginger street kitten whose mouth hurt too much to eat. Nursing him back to health was the start of a garden for second chances.',
    },
    {
        img: '/images/book/friend.jpg',
        alt: 'Illustration: a woman picking up the cowboy hat blown away by the wind',
        name: 'A friend with the same heart',
        text: 'One windy morning the hat flies off, and lands beside a stranger who already knows it. Two hearts, one dream.',
    },
];

const themes = [
    {
        title: 'One visit can light a lifelong spark',
        note: "A dad took his little girl to an animal shelter, and that one afternoon shaped her heart for the rest of her life. Young children turn experiences like this into who they become. It isn't about raising rescuers. It's about raising kind, confident hearts, and making a memory that bonds you together.",
        q: [
            'How do you think the little girl felt when she walked into the shelter for the very first time?',
            'If we visited a shelter together, which animal do you think would choose you?',
        ],
    },
    {
        title: 'Animals have feelings too',
        note: 'Animals feel fear, worry and loneliness, and can carry hurt from the past, just like us. And like us, they need love.',
        q: [
            'Tootsie was scared and missed her mommy. What do you think helped her feel safe again?',
            'What do you need when you feel scared?',
        ],
    },
    {
        title: 'Talking without words',
        note: "Cats don't understand our words. They read our tone of voice, our body and our touch to decide if they are safe and if they can trust us.",
        q: [
            'She knelt down, moved slowly and whispered. Why do you think that helped the kitten trust her?',
            'How could you show a cat you are friendly without saying a single word?',
        ],
    },
    {
        title: 'Caring is a daily job',
        note: "Feeding, fresh water, a clean litter box and brushing are a pet's version of a bath, brushing teeth and a healthy meal. Being cared for is something every living thing needs.",
        q: [
            'Tootsie needed food, water and a clean bed every day. What do you need every day to stay healthy?',
            'Who takes care of you? What do they do for you?',
        ],
    },
    {
        title: 'Why grown-ups say no',
        note: 'Tootsie got sick from one sugary bite. Rules about food, sleep and safety protect animals and children alike. A “no” is often love in disguise.',
        q: [
            'Why did Tootsie feel sick after her sweet treat?',
            'Can you think of a time Mom or Dad said no because they love you?',
        ],
    },
    {
        title: 'Family is forever',
        note: "Many pets are put outside when they grow up, get lost, or are left behind when families move. When someone joins our family, our love doesn't change when life does.",
        q: [
            'Why did the family make sure Tootsie came all the way to Dubai with them?',
            'What does it mean to be part of a family?',
        ],
    },
    {
        title: 'Helping before it hurts',
        note: 'There are too many street cats around the world. TNR (Trap, Neuter, Return) means fewer kittens are born into hunger and danger. It is a kind, long-term way to stop suffering.',
        q: [
            'Why is it kinder to help early, before more kittens are born on the street?',
            'What do you think life is like for a kitten with no home?',
        ],
    },
    {
        title: 'Different hearts, same dream',
        note: 'Two women from different worlds, cultures and backgrounds built a sanctuary together. When people share good intentions, they can do far more as a team than alone.',
        q: [
            'The two friends came from very different places. What did they have in common?',
            'What could your class or family do together that no one could do alone?',
        ],
    },
    {
        title: 'Notice, and use your voice',
        note: "Change starts with noticing the world around us. Sharing the cats' stories is what helped people in the UAE learn how to help. Every voice, even a small one, matters.",
        q: [
            'Have you ever noticed an animal that needed help? What did you do, or what could you do?',
            'How could you tell other people about animals who need help?',
        ],
    },
];

const themeTints = ['bg-[#FFEDE9]', 'bg-[#EEF8F6]', 'bg-[#FBF9F8]'];

const familySteps = [
    ['Read Chapter 1 together.', 'Talk about how the kittens at the shelter might feel.'],
    ['Visit a shelter as a family or class.', 'Let your child notice, ask questions and say a gentle hello.'],
    ["When you're ready, adopt.", "One adoption changes an animal's life forever, and so many are waiting for a family."],
];

const activities = [
    ['Gentle hands, soft voices', 'Practise saying hello to a toy cat: crouch low, speak softly, hold out a slow hand and wait. Talk about why a quiet hello feels safer.'],
    ['My care, their care', 'Draw two columns: what I need every day (bath, teeth, healthy food) and what a cat needs (food, water, clean litter, brushing). Spot the matches.'],
    ['A pet is for life', 'Make a family promise poster: “When we bring a pet home, they stay with us, wherever we go.”'],
    ['The noticing walk', 'Take a short walk and notice every animal you see. Back home, talk about what each one might need, and who could help.'],
];

const challenge = [
    'Put out a bowl of fresh water for animals on a hot day.',
    'Never chase a cat. Sit still and let it come to you.',
    'If you see an animal that looks hurt, tell a grown-up.',
    'Help feed a pet every morning before you play.',
    'Tell a friend why adopting from a shelter matters.',
];

const stats = [
    ['3,000+', 'Cats rescued', 'text-[#E5654A]'],
    ['1,000+', 'Adoptions', 'text-[#2F8A77]'],
    ['1,000+', 'Cats spayed and neutered', 'text-[#E5654A]'],
    ['1', 'Sanctuary of second chances', 'text-[#2F8A77]'],
];

const getInvolved = [
    ['Schools', 'A video story time with Dina, and a short talk on kindness to animals.', `mailto:${CONTACT_EMAIL}`, 'Ask about a visit'],
    ['Companies', 'Team volunteering days, adoption days at your office, and books for staff families.', `mailto:${CONTACT_EMAIL}`, 'Talk to us'],
    ['Families', 'Foster a cat for a few weeks, or volunteer at the sanctuary together.', `mailto:${CONTACT_EMAIL}`, 'Get in touch'],
    ['Sanctuary wish list', 'Food and supplies for the cats, on Amazon.ae.', WISHLIST_URL, 'See the wish list'],
];

const primaryBtn =
    'inline-block rounded-full bg-[#FAC2AC] px-[30px] py-[15px] text-[15px] font-bold text-[#30160D] shadow-[0_2px_0_#E9A58B] transition hover:bg-[#efa68a]';
const h2 = 'text-[32px] font-bold leading-[1.15] text-gray-900 sm:text-[42px]';
const eyebrow = 'text-sm font-bold';

function DinaNote({ children }) {
    return (
        <div className="flex flex-col gap-2.5 rounded-[22px] bg-[#FFF8F3] px-6 py-[22px]">
            {children}
            <p className={`${script} text-[30px] leading-none text-[#B4432B]`}>– Dina</p>
        </div>
    );
}

function ThemeCarousel() {
    const [active, setActive] = useState(0);
    const [height, setHeight] = useState(600);
    const cardRefs = useRef([]);
    const touchX = useRef(0);
    const n = themes.length;

    const go = useCallback((i) => setActive(((i % n) + n) % n), [n]);

    useEffect(() => {
        const fit = () => {
            const max = Math.max(0, ...cardRefs.current.map((c) => (c ? c.offsetHeight : 0)));
            if (max > 0) setHeight(Math.ceil(max) + 40);
        };
        fit();
        window.addEventListener('resize', fit);
        window.addEventListener('load', fit);
        document.fonts?.ready?.then(fit);
        return () => {
            window.removeEventListener('resize', fit);
            window.removeEventListener('load', fit);
        };
    }, []);

    const scale = [1, 0.86, 0.74];
    const opacity = [1, 0.7, 0.35];

    return (
        <div className="flex flex-col items-center gap-[22px]">
            <div
                role="region"
                aria-roledescription="carousel"
                aria-label="Kindness themes"
                tabIndex={0}
                className="relative w-full overflow-hidden outline-none"
                style={{ height }}
                onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        go(active + 1);
                    }
                    if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        go(active - 1);
                    }
                }}
                onTouchStart={(e) => {
                    touchX.current = e.touches[0].clientX;
                }}
                onTouchEnd={(e) => {
                    const dx = e.changedTouches[0].clientX - touchX.current;
                    if (dx < -40) go(active + 1);
                    if (dx > 40) go(active - 1);
                }}
            >
                {themes.map((t, i) => {
                    let o = i - active;
                    if (o > n / 2) o -= n;
                    if (o < -n / 2) o += n;
                    const a = Math.abs(o);
                    const visible = a <= 2;
                    return (
                        <article
                            key={t.title}
                            ref={(el) => (cardRefs.current[i] = el)}
                            aria-hidden={a ? 'true' : 'false'}
                            onClick={() => a && go(i)}
                            className="absolute left-1/2 top-1/2 box-border flex w-[min(400px,84vw)] flex-col overflow-hidden rounded-[28px] bg-white transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                            style={{
                                transform: `translate(-50%, -50%) translateX(calc(${o} * min(270px, 46vw))) scale(${visible ? scale[a] : 0.6})`,
                                opacity: visible ? opacity[a] : 0,
                                zIndex: 10 - a,
                                pointerEvents: visible ? 'auto' : 'none',
                                cursor: a ? 'pointer' : 'default',
                                boxShadow: a ? '0 8px 24px rgba(48,22,13,0.08)' : '0 24px 50px rgba(48,22,13,0.18)',
                            }}
                        >
                            <div className={`${themeTints[i % 3]} flex flex-col gap-1.5 px-[26px] pb-5 pt-6`}>
                                <span className={`${script} text-4xl leading-none text-[#B4432B]`}>
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <h3 className="text-[22px] font-bold leading-[1.25] text-gray-900">{t.title}</h3>
                            </div>
                            <div className="flex flex-col gap-[18px] px-[26px] pb-[26px] pt-5">
                                <div className="flex flex-col gap-1.5">
                                    <p className="text-xs font-extrabold uppercase tracking-[0.06em] text-[#2F6F62]">For grown-ups</p>
                                    <p className="text-[15px] leading-[1.6] text-gray-700">{t.note}</p>
                                </div>
                                <div className="flex flex-col gap-2.5">
                                    <p className="text-xs font-extrabold uppercase tracking-[0.06em] text-[#B4432B]">Ask the children</p>
                                    <p className="rounded-[18px_18px_18px_4px] bg-[#FFEDE9] px-3.5 py-3 text-[15px] leading-normal text-gray-800">
                                        {t.q[0]}
                                    </p>
                                    <p className="ml-[18px] rounded-[18px_18px_4px_18px] bg-[#EEF8F6] px-3.5 py-3 text-[15px] leading-normal text-gray-800">
                                        {t.q[1]}
                                    </p>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
            <div className="flex items-center gap-3.5">
                <button
                    type="button"
                    aria-label="Previous theme"
                    onClick={() => go(active - 1)}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(48,22,13,0.12)]"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M15 5l-7 7 7 7" fill="none" stroke="#30160D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
                <div className="flex items-center">
                    {themes.map((t, i) => (
                        <button
                            key={t.title}
                            type="button"
                            aria-label={`Theme ${i + 1}: ${t.title}`}
                            aria-current={i === active ? 'true' : 'false'}
                            onClick={() => go(i)}
                            className="flex items-center px-1 py-[18px]"
                        >
                            <span
                                className={`block h-2.5 rounded-full transition-all duration-300 ${
                                    i === active ? 'w-7 bg-[#E5654A]' : 'w-2.5 bg-[#F0C9BB]'
                                }`}
                            />
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    aria-label="Next theme"
                    onClick={() => go(active + 1)}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAC2AC] shadow-[0_2px_10px_rgba(48,22,13,0.12)]"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M9 5l7 7-7 7" fill="none" stroke="#30160D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default function Book({ availableCats = [] }) {
    return (
        <AppLayout currentPath="/book">
            <SeoHead
                title="The Girl with the Cowboy Hat Who Rescues Cats – a true story for children"
                description="A true story for children aged 4 and up about adopting a shelter kitten and rescuing thousands of cats in Dubai. Hardcover, paperback and Kindle."
                image="/images/book/book-mockup.png"
                type="book"
            />
            <Head>
                <link head-key="caveat-font" href="https://fonts.bunny.net/css?family=caveat:500,700|figtree:700,800&display=swap" rel="stylesheet" />
                <script
                    head-key="book-jsonld"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }}
                />
            </Head>

            {/* Hero */}
            <section className="bg-[#FFEDE9]">
                <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-10 px-6 pb-20 pt-16">
                    <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5">
                        <p className={`${eyebrow} text-[#30160D]`}>A true story for children aged 4 and up</p>
                        <h1 className="text-[40px] font-bold leading-[1.04] tracking-[-1.4px] text-gray-900 sm:text-[56px]">
                            Kindness begins when we <span className="text-[#2F8A77]">notice</span>.
                        </h1>
                        <p className="max-w-[560px] text-[19px] leading-[1.65] text-gray-700">
                            Who would have thought that a few bowls of food for the neighbourhood cats would grow into more than 3,000
                            rescues, and a sanctuary where 600 cats now wait for a family? We never know what one small act of kindness
                            can start. This true story shows children that the choices they make today can ripple out and change the
                            world, for animals or for any dream they care about.
                        </p>
                        <div className="flex flex-wrap gap-3 pt-1">
                            <a href={BOOK_URL} target="_blank" rel="noopener" className={primaryBtn}>
                                Get the book
                            </a>
                            <a
                                href="#teachers"
                                className="inline-block rounded-full bg-white px-[30px] py-[15px] text-[15px] font-bold text-[#111]"
                            >
                                Teachers, start here
                            </a>
                        </div>
                        <p className="text-sm text-gray-500">Hardcover, paperback and Kindle · 10 short chapters · Written by Dina Taji</p>
                    </div>
                    <div className="flex min-w-0 flex-[1.4_1_560px] flex-wrap items-center justify-center gap-6">
                        <img
                            src="/images/book/book-mockup.png"
                            alt="The book, front and back covers: The Girl with the Cowboy Hat Who Rescues Cats by Dina Taji"
                            className="block aspect-[1200/1024] w-full min-w-0 max-w-[520px] flex-[1_1_340px] object-contain"
                        />
                        <figure className="m-0 flex flex-[0_0_200px] flex-col items-center gap-2">
                            <div
                                className="h-[356px] w-[200px] overflow-hidden rounded-[22px] border-[6px] border-white bg-white shadow-[0_18px_40px_rgba(48,22,13,0.22)]"
                                style={{ WebkitMaskImage: '-webkit-radial-gradient(white, black)' }}
                            >
                                <video
                                    src="/videos/book-sanctuary.mp4"
                                    poster="/images/book/video-poster.jpg"
                                    controls
                                    playsInline
                                    preload="metadata"
                                    aria-label="Video: Dina at the Dubai Street Kitties sanctuary"
                                    className="book-video block h-full w-full bg-white object-cover"
                                />
                            </div>
                            <figcaption className={`${script} text-center text-2xl text-[#30160D]`}>The girl behind the book</figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            {/* Story */}
            <section id="story" className="bg-white">
                <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pb-10 pt-24">
                    <img
                        src="/images/book/dad-and-girl.jpg"
                        alt="Illustration: a dad leading his little girl out of her bedroom on a sunny morning"
                        className="block aspect-[5/4] w-full max-w-[540px] flex-[1_1_380px] rounded-3xl object-cover"
                    />
                    <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-[18px]">
                        <p className={`${eyebrow} text-[#2F6F62]`}>Chapter One</p>
                        <h2 className={h2}>It started with a surprise from Dad</h2>
                        <p className="text-[17px] leading-[1.7] text-gray-700">
                            “Get dressed up quick, sleepyhead!” One sunny morning, Dad has a special place to show his little girl. Hand
                            in hand, they arrive at a small animal shelter full of kittens: some sleepy, some shy, some scared.
                        </p>
                        <blockquote className="border-l-4 border-[#FAC2AC] py-1 pl-[18px] text-lg italic leading-[1.6] text-[#30160D]">
                            “Daddy, why are they all here?
                            <br />
                            Why do some look so scared?”
                        </blockquote>
                        <blockquote className="border-l-4 border-[#85C3B6] py-1 pl-[18px] text-lg italic leading-[1.6] text-[#1F5148]">
                            “A shelter keeps them safe and warm,
                            <br />
                            until they find a loving home.”
                        </blockquote>
                        <div className="mt-1.5">
                            <DinaNote>
                                <p className="text-base leading-[1.7] text-gray-700">
                                    My dad is the reason I grew up with compassion for every living being. He taught me, from a very young
                                    age, to notice animals and understand how they feel. Little did he know that one surprise visit would
                                    create a bond between us, and a memory I will never forget for the rest of my life.
                                </p>
                                <p className="text-base font-semibold leading-[1.6] text-[#30160D]">
                                    Never underestimate what one afternoon with a child can start.
                                </p>
                            </DinaNote>
                        </div>
                    </div>
                </div>
                <div className="mx-auto flex max-w-[1200px] flex-wrap-reverse items-center gap-14 px-6 pb-24 pt-10">
                    <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-[18px]">
                        <h2 className={h2}>Then a tiny gray kitten became her best friend</h2>
                        <p className="text-[17px] leading-[1.7] text-gray-700">
                            She was trembling, alone and missing her mommy, worried that nobody would like her. The little girl knelt
                            down and whispered:
                        </p>
                        <p className={`${script} text-[40px] leading-[1.15] text-[#B4432B]`}>
                            “I think you're perfect just as you are, my dear.”
                        </p>
                        <DinaNote>
                            <p className="text-base leading-[1.7] text-gray-700">
                                Tootsie became my best friend. On the days I felt alone, or when other kids picked on me, she was always
                                right there by my side, loving me without conditions. Caring for her taught me responsibility. And she
                                taught me that animals feel fear, loneliness and love, just like we do.
                            </p>
                        </DinaNote>
                        <p className="text-[17px] leading-[1.7] text-gray-700">
                            <strong className="text-gray-900">Love is a universal need.</strong> A bond with an animal helps a child feel
                            calmer, safer and loved, and it gently grows kindness, empathy and responsibility. Whether you adopt or simply
                            read this story together, it's a beautiful way to help children understand how animals feel.
                        </p>
                    </div>
                    <img
                        src="/images/book/tootsie.jpg"
                        alt="Illustration: Tootsie, a fluffy gray kitten with blue eyes, curled in a pink basket"
                        className="block aspect-[5/4] w-full max-w-[540px] flex-[1_1_380px] rounded-3xl object-cover"
                    />
                </div>
            </section>

            {/* Characters */}
            <section className="bg-[#FBF9F8]">
                <div className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 py-[88px]">
                    <div className="flex flex-col gap-2.5 text-center">
                        <h2 className={h2}>Meet the friends in the story</h2>
                        <p className="text-[17px] text-gray-700">Every one of them is based on someone real.</p>
                    </div>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[22px]">
                        {characters.map((c) => (
                            <div key={c.name} className="flex flex-col gap-3 rounded-3xl bg-white px-3.5 pb-6 pt-3.5">
                                <img src={c.img} alt={c.alt} className="block aspect-[5/4] w-full rounded-2xl object-cover" />
                                <h3 className="px-2 text-[22px] font-bold">{c.name}</h3>
                                <p className="px-2 text-[15px] leading-[1.6] text-gray-700">{c.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mom's wish */}
            <section className="bg-[#EEF8F6]">
                <div className="mx-auto flex max-w-[900px] flex-col items-center gap-[22px] px-6 py-24 text-center">
                    <p className={`${eyebrow} text-[#2F6F62]`}>Mom's wish, tucked inside the hat</p>
                    <p className={`${script} text-[34px] leading-[1.25] text-[#1F3B36] sm:text-[46px]`}>
                        May kindness guide each step you take.
                        <br />
                        May courage grow with choices you make.
                        <br />
                        May you protect both great and small.
                        <br />
                        And may love lead you through it all.
                    </p>
                    <p className="max-w-[560px] text-base leading-[1.6] text-gray-700">
                        Years later, whenever a rescue gets hard, she touches the hat and remembers these words.
                    </p>
                </div>
            </section>

            {/* Teachers and parents */}
            <section id="teachers" className="scroll-mt-24 bg-[#FFEDE9]">
                <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-24">
                    <div className="flex max-w-[760px] flex-col gap-3">
                        <p className={`${eyebrow} text-[#30160D]`}>For teachers and parents</p>
                        <h2 className={h2}>Spark the room with questions about kindness</h2>
                        <p className="text-[17px] leading-[1.65] text-gray-700">
                            Nine themes straight from the story. Each card has a note for you, and two questions to ask the children.
                        </p>
                    </div>

                    <ThemeCarousel />

                    <div className="flex flex-wrap items-center gap-9 rounded-[28px] bg-white p-9">
                        <div className="flex flex-[1_1_380px] flex-col gap-3.5">
                            <p className={`${eyebrow} text-[#2F6F62]`}>For families</p>
                            <h3 className="text-[30px] font-bold leading-[1.2]">Start your own story together</h3>
                            <p className="text-base leading-[1.7] text-gray-700">
                                Sometimes the smallest experience changes a child forever. A shelter visit teaches compassion you can't
                                learn from a screen, and it gives you a memory to share for years.
                            </p>
                            <p className={`${script} text-[30px] leading-[1.2] text-[#B4432B]`}>
                                “That day bonded me and my dad for the rest of our lives.” – Dina
                            </p>
                        </div>
                        <ol className="m-0 flex flex-[1_1_380px] list-none flex-col gap-3.5 p-0">
                            {familySteps.map(([bold, rest], i) => (
                                <li key={bold} className="flex items-start gap-3.5">
                                    <span className="flex h-9 flex-[0_0_36px] items-center justify-center rounded-full bg-[#FAC2AC] font-extrabold text-[#30160D]">
                                        {i + 1}
                                    </span>
                                    <span className="text-base leading-[1.55] text-gray-800">
                                        <strong>{bold}</strong> {rest}
                                    </span>
                                </li>
                            ))}
                            <li className="pl-[50px]">
                                <Link
                                    href="/available-cats"
                                    className="inline-block rounded-full bg-[#FAC2AC] px-6 py-[13px] text-[15px] font-bold text-[#30160D]"
                                >
                                    Meet cats waiting for a home
                                </Link>
                            </li>
                        </ol>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-2xl font-bold">Activities to try together</h3>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
                            {activities.map(([title, text]) => (
                                <div key={title} className="flex flex-col gap-2 rounded-[20px] bg-white p-6">
                                    <h4 className="text-lg font-bold">{title}</h4>
                                    <p className="text-[15px] leading-[1.55] text-gray-700">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Kids */}
            <section id="kids" className="bg-white">
                <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-9 px-6 py-24">
                    <div className="flex max-w-[760px] flex-col gap-3 text-center">
                        <p className={`${eyebrow} text-[#2F6F62]`}>For kids</p>
                        <h2 className="text-[34px] font-bold leading-[1.1] sm:text-[46px]">You are never too small to make a difference</h2>
                        <p className="text-[17px] leading-[1.65] text-gray-700">
                            Try the Cowboy Hat Kindness Challenge. How many can you do this week?
                        </p>
                    </div>
                    <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
                        {challenge.map((text, i) => (
                            <div
                                key={text}
                                className={`${themeTints[i % 3]} flex flex-col items-center gap-2.5 rounded-3xl px-[22px] py-[26px] text-center`}
                            >
                                <p className="text-[32px] font-extrabold text-[#30160D]">{i + 1}</p>
                                <p className="text-base font-semibold leading-normal text-gray-800">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Real life */}
            <section id="real" className="bg-[#FBF9F8]">
                <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-24">
                    <div className="flex flex-col gap-3 text-center">
                        <p className={`${eyebrow} text-[#30160D]`}>The girl in the hat is real</p>
                        <h2 className={h2}>On the page, and in real life</h2>
                    </div>
                    <div className="flex flex-wrap justify-center gap-6">
                        <figure className="m-0 flex max-w-[460px] flex-[1_1_340px] flex-col gap-2.5">
                            <img
                                src="/images/book/sanctuary-dina.jpg"
                                alt="Illustration from the book: the girl in the cowboy hat surrounded by rescued cats"
                                className="block aspect-[3/4] w-full rounded-3xl object-cover"
                            />
                            <figcaption className={`${script} text-center text-[28px] text-gray-500`}>in the book…</figcaption>
                        </figure>
                        <figure className="m-0 flex max-w-[460px] flex-[1_1_340px] flex-col gap-2.5">
                            <img
                                src="/images/book/dina-cowboy-hat.jpg"
                                alt="Dina Taji in her cowboy hat at the sanctuary, holding a cat with more cats around her"
                                className="block aspect-[3/4] w-full rounded-3xl object-cover"
                            />
                            <figcaption className={`${script} text-center text-[28px] text-gray-500`}>…and at the sanctuary today</figcaption>
                        </figure>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-10 rounded-[28px] bg-white p-9 text-center">
                        <div className="flex max-w-[760px] flex-[1_1_340px] flex-col items-center gap-3.5">
                            <h3 className="text-[26px] font-bold leading-[1.25]">Come inside the sanctuary</h3>
                            <p className="text-base leading-[1.7] text-gray-700">
                                Dina's dad first took her to a shelter when she was a little girl. Years later in Dubai, she began cycling
                                her neighbourhood at sunrise with cat food in her backpack. Today, with her friend and a team of vets and
                                volunteers, she has rescued more than 3,000 cats.
                            </p>
                            <p className={`${script} text-[30px] text-[#B4432B]`}>“This is only the beginning.”</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4 text-center">
                        {stats.map(([n, label, color]) => (
                            <div key={label}>
                                <p className={`text-[44px] font-bold ${color}`}>{n}</p>
                                <p className="text-sm text-gray-500">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Adopt */}
            <section id="adopt" className="bg-white">
                <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-24">
                    <div className="flex flex-wrap items-center gap-12">
                        <img
                            src="/images/book/father-daughter.jpg"
                            alt="Illustration: a father and daughter arriving at the sanctuary to adopt"
                            className="block aspect-[5/4] w-full max-w-[520px] flex-[1_1_360px] rounded-3xl object-cover"
                        />
                        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-4">
                            <p className={`${eyebrow} text-[#2F6F62]`}>The last chapter</p>
                            <h2 className={h2}>Finish the story at home</h2>
                            <p className="text-[17px] leading-[1.7] text-gray-700">
                                The book ends with a father and daughter walking through the sanctuary door to adopt, just like Dina and
                                her dad all those years ago. More than 600 real cats at the sanctuary are waiting for that moment.
                            </p>
                            <p className="text-[15px] leading-[1.6] text-gray-500">
                                Every cat is health-tested, vaccinated, microchipped and spayed or neutered, and can go home in the UAE or
                                abroad.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/available-cats"
                                    className="inline-block rounded-full bg-[#FAC2AC] px-7 py-[15px] text-[15px] font-bold text-[#30160D]"
                                >
                                    Meet the cats
                                </Link>
                                <Link
                                    href="/adoption-abroad"
                                    className="inline-block rounded-full border border-[#E5DED8] bg-white px-7 py-[15px] text-[15px] font-bold text-[#111]"
                                >
                                    Adopting from abroad?
                                </Link>
                            </div>
                        </div>
                    </div>
                    {availableCats.length > 0 && (
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
                            {availableCats.map((cat) => (
                                <Link
                                    key={cat.id}
                                    href={route('cat-profile.show', cat.id)}
                                    className="flex flex-col items-center gap-2.5 rounded-[22px] bg-[#FBF9F8] px-3 pb-[18px] pt-3 text-center"
                                >
                                    <img src={cat.image} alt={cat.name} className="block aspect-square w-full rounded-[14px] object-cover" />
                                    <span className="text-xl font-bold text-gray-900">{cat.name}</span>
                                    {cat.traits?.[0] && (
                                        <span className="rounded-full bg-[#FFEDE9] px-3 py-1.5 text-xs font-semibold text-[#B4432B]">
                                            {cat.traits[0]}
                                        </span>
                                    )}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Get involved */}
            <section className="bg-[#EEF8F6]">
                <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-[88px]">
                    <h2 className="text-center text-[30px] font-bold leading-[1.15] sm:text-[40px]">
                        “Imagine what ten people can do. Imagine one hundred.”
                    </h2>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[18px]">
                        {getInvolved.map(([title, text, href, cta]) => (
                            <div key={title} className="flex flex-col items-start gap-2 rounded-[22px] bg-white p-[26px]">
                                <h3 className="text-[19px] font-bold">{title}</h3>
                                <p className="text-[15px] leading-[1.55] text-gray-700">{text}</p>
                                <a
                                    href={href}
                                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                                    className="text-[15px] font-bold text-gray-900 underline hover:text-[#30160D]"
                                >
                                    {cta}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sign-off */}
            <section className="bg-white">
                <div className="mx-auto flex max-w-[760px] flex-col items-center gap-3 px-6 py-20 text-center">
                    <p className="text-base leading-[1.6] text-gray-700">
                        To every child reading this: be kind, be brave, protect those who need you, and when something good touches your
                        heart, follow it.
                    </p>
                    <p className={`${script} text-[38px] text-[#B4432B]`}>With love, Dina</p>
                    <a href={BOOK_URL} target="_blank" rel="noopener" className={`${primaryBtn} mt-3`}>
                        Get the book
                    </a>
                </div>
            </section>
        </AppLayout>
    );
}
