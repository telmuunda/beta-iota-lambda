---
topic: optics
difficulty: 3
answer: 1.003
unit: °
tolerance: 0.01
notes: interference-and-diffraction
source: classic
---

<!-- en -->
# A star rises over the sea

A radio receiver stands on the shore, $h = 3.0\ \text{m}$ above a calm sea. It records radio waves of wavelength
$\lambda = 21\ \text{cm}$ from a star that is just rising over the horizon. As the star climbs, the signal grows and fades in
turn, because the sea reflects the waves like a mirror.

At what angle above the horizon is the star when the signal reaches its **first maximum**? Give the answer in degrees. The
electric field of the wave changes sign when it is reflected from the water at a grazing angle.

<!-- hint -->
Replace the reflected ray by a straight ray to the mirror image of the receiver, $h$ below the surface. What is the path
difference? And what does the change of sign do to the condition for a maximum?

<!-- solution -->
The star is very far away, so its rays are parallel. The reflected ray reaches the receiver after the same path as a straight
ray to the **mirror image** of the receiver, which lies $2h$ directly below it. For a star at angle $\alpha$ above the horizon
the path difference is

$$
\Delta = 2h\sin\alpha .
$$

The reflection changes the sign of the field, which is the same as an extra half-wavelength. So the waves reinforce each other
when

$$
2h\sin\alpha + \frac\lambda2 = m\lambda, \qquad m = 1, 2, 3, \dots
$$

The first maximum is $m = 1$:

$$
\sin\alpha = \frac{\lambda}{4h} = \frac{0.21}{12} = 0.0175 \quad\Rightarrow\quad \alpha \approx 1.0° .
$$

**Check the limit.** At $\alpha = 0$ the two paths are equal but the waves have opposite signs, so the signal starts from
**zero** at the horizon. If you forget the sign change you get $\sin\alpha = \lambda/2h$, that is $2.0°$, which is in fact the first
minimum.

This is Lloyd's mirror. Radio astronomers used it in the 1940s: with a single antenna on a cliff the sea supplies the second one,
at a distance $2h$ — a cheap interferometer.

<!-- mn -->
# Далайн дээгүүр мандах од

Радио хүлээн авагч эрэг дээр, тайван далайн түвшнээс $h = 3.0\ \text{м}$ өндөрт байна. Тэр дөнгөж тэнгэрийн хаяанаас мандаж буй
одноос ирэх $\lambda = 21\ \text{см}$ долгионы урттай радио долгионыг бүртгэнэ. Од дээшлэх тусам дохио ээлжлэн хүчтэй, сул болно,
учир нь далай долгионыг толь шиг ойлгоно.

Дохио **анхны максимумдаа** хүрэх үед од тэнгэрийн хаяанаас ямар өнцөгт байх вэ? Хариуг градусаар өг. Уснаас маш налуу ойход
долгионы цахилгаан орны тэмдэг эсрэгээр солигдоно.

<!-- hint -->
Ойсон туяаг хүлээн авагчийн толин дүрс рүү, өөрөөр хэлбэл гадаргаас $h$ доош орших цэг рүү очих шулуун туяагаар соль. Замын
ялгавар хэд вэ? Тэмдэг солигдох нь максимумын нөхцөлийг яаж өөрчлөх вэ?

<!-- solution -->
Од маш хол тул туяанууд нь зэрэгцээ. Ойсон туяаны зам нь хүлээн авагчийн **толин дүрс** рүү очих шулуун туяаны замтай ижил; тэр
дүрс хүлээн авагчаас эгц доош $2h$ зайд оршино. Од тэнгэрийн хаяанаас $\alpha$ өнцөгт байхад замын ялгавар

$$
\Delta = 2h\sin\alpha .
$$

Ойлт орны тэмдгийг солих нь нэмэлт хагас долгионы урттай адил. Тиймээс долгионууд бие биеэ хүчжүүлэх нөхцөл

$$
2h\sin\alpha + \frac\lambda2 = m\lambda, \qquad m = 1, 2, 3, \dots
$$

Анхны максимум $m = 1$:

$$
\sin\alpha = \frac{\lambda}{4h} = \frac{0.21}{12} = 0.0175 \quad\Rightarrow\quad \alpha \approx 1.0° .
$$

**Хязгаарыг шалгая.** $\alpha = 0$ үед хоёр зам тэнцүү боловч долгионууд эсрэг тэмдэгтэй тул дохио тэнгэрийн хаяанд **тэгээс**
эхэлнэ. Тэмдэг солигдохыг мартвал $\sin\alpha = \lambda/2h$ буюу $2.0°$ гарах ба энэ нь үнэндээ анхны минимум юм.

Үүнийг Ллойдын толь гэдэг. 1940-өөд оны радио одон орон судлаачид ашиглаж байжээ: хадан дээрх ганц антенны хоёр дахь хосыг нь далай
өөрөө $2h$ зайд бий болгоно — хямд интерферометр.
