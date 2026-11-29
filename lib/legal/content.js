// نصوص الصفحات القانونية الأربع (من ملف "نصوص موقع بلاك بيرلز للتقنية"، نسخة 23 نوفمبر 2026).
// {cr} و{email} وأمثالها تُستبدل تلقائياً من lib/legal/fields.js.
// Legal page copy. Tokens such as {cr} are filled from lib/legal/fields.js.

export const LEGAL_PAGES = ["terms", "governance", "privacy", "intellectual-property"];

const ar = {
  ui: {
    kicker: "الشؤون القانونية",
    effective: "تاريخ النفاذ:",
    toc: "في هذه الصفحة",
    pagesNav: "الصفحات القانونية",
    askTitle: "لديك سؤال حول هذه الصفحة؟",
    askBody: "تواصل معنا وسيتولى الفريق المختص الرد عليك.",
    askCta: "تواصل معنا",
  },
  pages: {
    terms: {
      label: "شروط الاستخدام",
      title: "شروط استخدام الموقع",
      lead: "الشروط التي تنظّم تصفّح موقع بلاك بيرلز واستخدامه والتواصل مع الشركة من خلاله.",
      description: "شروط استخدام موقع شركة اللؤلؤ الأسود القابضة: مشغّل الموقع، والاستخدام المسموح، والتحديثات والأنظمة السارية.",
      sections: [
        {
          title: "مشغّل الموقع",
          body: "تدير شركة اللؤلؤ الأسود القابضة موقع بلاك بيرلز. بيانات الشركة لأغراض التواصل هي {cr}، {address}، {email}، {mobile}. تاريخ النفاذ {effectiveDate}.",
        },
        {
          title: "الغرض والتعاقد",
          body: "يعرّف الموقع بالشركة ومشاريعها وأعمالها، ويتيح إرسال الاستفسارات. تُحدّد تفاصيل أي خدمة أو مشروع ونطاقه ومقابله في الوثيقة التعاقدية المبرمة مع الجهة المحددة فيها.",
        },
        {
          title: "الاستخدام المسموح",
          body: "يُتاح تصفّح الموقع والتواصل مع الشركة لأغراض مشروعة. يُحظر تعطيل الموقع أو محاولة الوصول إلى أنظمته وحساباته من دون تصريح أو انتحال صفة الشركة أو أحد ممثليها.",
        },
        {
          title: "محتوى الموقع",
          body: "يخضع استعمال محتوى الموقع للأحكام المبيّنة في صفحة [[intellectual-property|حقوق الملكية الفكرية]].",
        },
        {
          title: "التحديثات والأنظمة",
          body: "ننشر النسخة المحدثة من الشروط وتاريخ نفاذها في هذه الصفحة. يخضع استخدام الموقع للأنظمة السارية في المملكة العربية السعودية. للاستفسارات أو الإبلاغ عن استخدام مادة محمية، راسلونا على {email}.",
        },
      ],
    },
    governance: {
      label: "الحوكمة",
      title: "الحوكمة",
      lead: "كيف نعتمد المحتوى المنشور على موقعنا، ونتحقق من دقته وحقوق نشره.",
      description: "حوكمة محتوى موقع شركة اللؤلؤ الأسود القابضة: اعتماد المحتوى، ونسبة الأعمال، والشراكات، وتعارض المصالح.",
      sections: [
        {
          title: "اعتماد المحتوى",
          body: "تعتمد شركة اللؤلؤ الأسود القابضة محتوى موقعها عبر أصحاب الصلاحية.",
        },
        {
          title: "نسبة الأعمال والشراكات",
          body: "نتحقق من نسبة الأعمال للجهة التي نفّذتها ومن حقوق نشر المواد، ونوضح صفة الشراكات وفترتها عند عرضها.",
        },
        {
          title: "تعارض المصالح",
          body: "نتعامل مع تعارض المصالح بالإفصاح عنه ومراجعة القرار وفق الصلاحيات المعتمدة.",
        },
        {
          title: "التواصل وطلب التصحيح",
          body: "للاستفسارات المتعلقة بالحوكمة أو طلب تصحيح معلومة منشورة، يمكن التواصل عبر {governanceEmail}.",
        },
      ],
    },
    privacy: {
      label: "سياسة الخصوصية",
      title: "سياسة الخصوصية",
      lead: "كيف نتعامل مع البيانات التي ترسلها إلينا عبر نماذج التواصل في الموقع، وما حقوقك فيها.",
      description: "سياسة خصوصية موقع شركة اللؤلؤ الأسود القابضة: البيانات التي نعالجها وأغراضها، وحفظها والإفصاح عنها، وحقوق أصحاب البيانات.",
      sections: [
        {
          title: "جهة التحكم",
          body: "شركة اللؤلؤ الأسود القابضة، {address}. يمكن التواصل بشأن بياناتك عبر {privacyEmail}. تاريخ النفاذ {effectiveDate}.",
        },
        {
          title: "البيانات والغرض",
          body: "عند إرسال نموذج التواصل، نعالج {formFields} ومضمون الاستفسار للرد عليه ومتابعته، بناءً على {legalBasis}. يبيّن النموذج الحقول اللازمة للرد والاختيارية، وأثر عدم تقديم الحقول اللازمة. {techData}",
        },
        {
          title: "الحفظ والإفصاح",
          body: "يُحفظ الطلب في {storageSystem} وتُتاح بياناته للمعنيين بالرد ولـ{providers} بالقدر اللازم. {transfer} نحتفظ بالبيانات لمدة {retention}، ثم نتلفها بطريقة آمنة ما لم يلزم الاحتفاظ بها نظامًا.",
        },
        {
          title: "حقوق أصحاب البيانات",
          body: "يحق لك طلب العلم والوصول والحصول على نسخة من بياناتك وتصحيحها وإتلافها وفق الضوابط السارية. يمكنك سحب الموافقة حين تكون أساس المعالجة، وتقديم شكوى للجهة المختصة. لتقديم طلب، راسل {privacyEmail} واذكر حقك المطلوب والطلب المرتبط به.",
        },
      ],
    },
    "intellectual-property": {
      label: "حقوق الملكية الفكرية",
      title: "حقوق الملكية الفكرية",
      lead: "لمن تعود الحقوق في محتوى الموقع، وكيف تطلب إذناً لاستعماله أو تبلغ عن مادة.",
      description: "حقوق الملكية الفكرية في موقع شركة اللؤلؤ الأسود القابضة: المحتوى والعلامات، وطلب الإذن وإبلاغ أصحاب الحقوق.",
      sections: [
        {
          title: "المحتوى والعلامات",
          body: "تعود الحقوق في النصوص والتصاميم والصور والشعارات المعروضة على هذا الموقع إلى شركة اللؤلؤ الأسود القابضة أو إلى أصحاب الحقوق بحسب كل مادة. وتُستخدم المواد المملوكة للغير في حدود حق الاستعمال المتاح.",
        },
        {
          title: "الإذن وإبلاغ أصحاب الحقوق",
          body: "يُتاح الاطلاع على المحتوى لأغراض التعريف. يتطلب نسخ المحتوى أو تعديله أو إعادة نشره أو استعماله تجاريًا إذنًا من صاحب الحق، إلا في الحدود التي يجيزها النظام. لطلب إذن أو الإبلاغ عن مادة، تواصلوا عبر {rightsEmail} مع رابط الصفحة ووصف المادة.",
        },
      ],
    },
  },
};

const en = {
  ui: {
    kicker: "Legal",
    effective: "Effective date:",
    toc: "On this page",
    pagesNav: "Legal pages",
    askTitle: "Questions about this page?",
    askBody: "Get in touch and the relevant team will respond.",
    askCta: "Contact us",
  },
  pages: {
    terms: {
      label: "Terms of use",
      title: "Website terms of use",
      lead: "The terms that govern browsing and using the Black Pearls website and contacting the Company through it.",
      description: "Terms of use for the Black Pearls Holding website: the operator, permitted use, updates and governing law.",
      sections: [
        {
          title: "Website operator",
          body: "The Black Pearls website is operated by شركة اللؤلؤ الأسود القابضة (the Company). Commercial registration number {cr}, business address {address}, contact email {email} and mobile {mobile}. Effective date {effectiveDate}.",
        },
        {
          title: "Purpose and agreements",
          body: "This website provides information about the Company, its ventures and its work. You can use it to send enquiries. The scope, fees and other terms of any engagement are set out in the agreement made with the entity named in that agreement.",
        },
        {
          title: "Permitted use",
          body: "You may browse the website and contact the Company for lawful purposes. Interfering with the website, accessing its systems or accounts without authorisation, or impersonating the Company or its representatives is prohibited.",
        },
        {
          title: "Website content",
          body: "Use of website content is subject to the [[intellectual-property|Intellectual Property]] page.",
        },
        {
          title: "Updates and governing law",
          body: "We publish the current version of these terms and its effective date on this page. Use of this website is governed by the laws of the Kingdom of Saudi Arabia. For questions or to report a potential rights issue, contact {email}.",
        },
      ],
    },
    governance: {
      label: "Governance",
      title: "Governance",
      lead: "How we approve the content published on our website and verify its accuracy and publishing rights.",
      description: "Website governance at Black Pearls Holding: content approval, attribution of work, partnerships and conflicts of interest.",
      sections: [
        {
          title: "Content approval",
          body: "The Company authorises the content published on its website.",
        },
        {
          title: "Attribution and partnerships",
          body: "We verify who performed the work featured on the site and the rights that allow us to publish it. When we present partnerships, we identify the nature and period of the relationship.",
        },
        {
          title: "Conflicts of interest",
          body: "We record conflicts of interest and review decisions through the appropriate approval process.",
        },
        {
          title: "Enquiries and corrections",
          body: "For governance enquiries or to request a correction, contact {governanceEmail}.",
        },
      ],
    },
    privacy: {
      label: "Privacy notice",
      title: "Privacy notice",
      lead: "How we handle the information you send us through the website's contact forms, and your rights over it.",
      description: "Privacy notice for the Black Pearls Holding website: the data we process and why, storage and disclosure, and your rights.",
      sections: [
        {
          title: "Data controller",
          body: "شركة اللؤلؤ الأسود القابضة, {address}. For privacy enquiries contact {privacyEmail}. Effective date {effectiveDate}.",
        },
        {
          title: "Data and purpose",
          body: "When you submit an enquiry, we process {formFields} and the details of your message to respond and follow up, on the basis of {legalBasis}. The form shows which fields are required and what happens if they are left blank. {techData}",
        },
        {
          title: "Storage and disclosure",
          body: "Enquiries are stored in {storageSystem} and are accessible to the staff handling them and {providers} as needed. {transfer} We keep the data for {retention}, then securely destroy it unless retention is required by law.",
        },
        {
          title: "Your rights",
          body: "You may ask to be informed about processing, access your data, obtain a copy, or request correction or destruction in accordance with applicable law. You may withdraw consent where processing relies upon it, and you may lodge a complaint with the competent authority. To exercise a right, contact {privacyEmail} with the details of your request.",
        },
      ],
    },
    "intellectual-property": {
      label: "Intellectual property",
      title: "Intellectual property",
      lead: "Who owns the rights in the website's content, and how to request permission or report material.",
      description: "Intellectual property on the Black Pearls Holding website: content and marks, permissions and rights enquiries.",
      sections: [
        {
          title: "Content and marks",
          body: "Rights in the text, designs, images and logos on this website belong to the Company or the relevant rights holders. We use material belonging to others within the scope of the rights available to us.",
        },
        {
          title: "Permissions and rights enquiries",
          body: "You may view the content for information. Copying, modifying, republishing or using content commercially requires permission from the rights holder unless permitted by law. To request permission or report an issue, email {rightsEmail} with the page link and a description of the material.",
        },
      ],
    },
  },
};

const LEGAL = { ar, en };

export function getLegal(locale) {
  return LEGAL[locale] || ar;
}