import Read from "@/components/Read";
import { metaOf } from "@/content/registry";
import { EMAIL, WHATSAPP } from "@/lib/content";
import { homes, service } from "@/lib/seo";

const path = "/ar";
const m = metaOf(path);
export const metadata = { ...m, alternates: { ...m.alternates, languages: homes } };
export default function Page() {
  return (
    <Read path={path} ld={[service]} aside={<div className="hero-c"><a className="btn" href={WHATSAPP}>راسلني على واتساب</a><a className="btn line" href={`mailto:${EMAIL}`}>البريد الإلكتروني</a></div>}>
      <p>اسمي أيمن زيوش، مطور مستقل (فريلانسر) أعيش في عنابة. أصمم وأبرمج المواقع الإلكترونية وتطبيقات الهاتف وبرامج التسيير. تتعامل مع شخص واحد من أول مكالمة إلى يوم الإطلاق.</p>
      <h2>ماذا أقدم</h2>
      <h3>مواقع إلكترونية</h3>
      <p>مواقع سريعة على الهاتف، بالعربية والفرنسية والإنجليزية. أنجزت مثلا <a href="https://riwaya-coffee.vercel.app">موقعا لمقهى في عنابة</a> فيه حجز الطاولات وقائمة تُفتح برمز QR.</p>
      <h3>تطبيقات الهاتف</h3>
      <p>تطبيق واحد يعمل على آيفون وأندرويد باستعمال Flutter. كنت مسؤولا عن تطبيق EasyA الذي تجاوز مليون تحميل.</p>
      <h3>برامج التسيير</h3>
      <ul>
        <li><a href="https://wajed-dz.vercel.app">واجد</a>: لمحلات تصليح الهواتف، والزبون يتابع جهازه من رابط على واتساب.</li>
        <li><a href="https://partance-dz.vercel.app">Partance</a>: لوكالات السفر، من ملفات الفيزا إلى الصندوق.</li>
      </ul>
      <h2>كيف نعمل</h2>
      <ul>
        <li>نتحدث عن نشاطك، في عنابة أو بالهاتف.</li>
        <li>تستلم خطة وسعرا مكتوبين قبل أن نبدأ.</li>
        <li>ترى التقدم كل أسبوع على هاتفك.</li>
        <li>في النهاية، اسم الموقع والحسابات والشيفرة كلها ملك لك.</li>
      </ul>
      <h2>أسئلة شائعة</h2>
      <h3>هل تعمل خارج عنابة؟</h3>
      <p>نعم، يمكنني العمل عن بعد مع أي مدينة في الجزائر وخارجها.</p>
      <h3>كم يكلف موقع أو تطبيق؟</h3>
      <p>حسب ما يجب أن يفعله. احكِ لي عن مشروعك وسأعطيك سعرا مكتوبا وواضحا.</p>
    </Read>
  );
}
