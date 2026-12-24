---
topic: mechanics
difficulty: 2
answer: 2.249
unit: m
tolerance: 0.01
notes: newtons-laws-and-constraints, projectile-motion
source: classic
---

<!-- en -->
# Sliding off a dome

A small puck rests on top of a smooth hemispherical dome of radius $R = 2.0\ \text{m}$ that is fixed to
flat ground. After a tiny push it slides down without friction. Take $g = 9.8\ \text{m/s}^2$.

How far from the **centre of the base** of the dome does the puck hit the ground?

<!-- hint -->
There are two problems here. First: the puck leaves the dome when the normal force drops to zero — at
what angle from the vertical is that? Second: from there on it is an ordinary projectile, launched
**downwards** along the tangent.

<!-- solution -->
**Where it leaves.** Let $\theta$ be the angle from the vertical. Energy gives

$$
v^2 = 2gR(1-\cos\theta).
$$

Along the radius, $mg\cos\theta - N = mv^2/R$. Contact is lost when $N = 0$:

$$
g\cos\theta = 2g(1-\cos\theta) \quad\Rightarrow\quad \cos\theta = \tfrac23, \qquad \theta \approx 48.2° .
$$

This angle depends on neither $R$ nor $g$. The speed there is $v = \sqrt{2gR/3} = 3.61\ \text{m/s}$.

**The flight.** The puck starts at horizontal distance $R\sin\theta = 1.491\ \text{m}$ and height
$R\cos\theta = 1.333\ \text{m}$. Its velocity is tangent to the dome:

$$
v_x = v\cos\theta = 2.41\ \text{m/s}, \qquad v_y = v\sin\theta = 2.69\ \text{m/s} \ \text{(down)}.
$$

The time to fall comes from $R\cos\theta = v_y t + \tfrac12 g t^2$:

$$
t = \frac{-v_y + \sqrt{v_y^2 + 2gR\cos\theta}}{g} = 0.315\ \text{s}.
$$

$$
x = R\sin\theta + v_x t = 1.491 + 0.759 \approx 2.25\ \text{m}.
$$

Two checks. The result is larger than $R$, so the puck does clear the dome. And $x$ is proportional to
$R$ (here $x = 1.125R$) with no $g$ in it: no other length can be built from the data.

<!-- mn -->
# Бөмбөгөр дээрээс гулсах

$R = 2.0\ \text{м}$ радиустай гөлгөр хагас бөмбөрцөг бөмбөгөрийг хавтгай газарт бэхэлжээ. Түүний орой
дээр байсан жижиг биеийг үл ялиг түлхэхэд үрэлтгүй гулсаж эхлэв. $g = 9.8\ \text{м/с}^2$ гэж ав.

Бие бөмбөгөрийн **суурийн төвөөс** ямар зайд газарт унах вэ?

<!-- hint -->
Энд хоёр бодлого нуугдаж байна. Нэгд: тулгуурын хүч тэг болох үед бие гадаргуугаас салдаг — энэ нь
босоо шулуунаас ямар өнцөгт тохиолдох вэ? Хоёрт: түүнээс хойш бие шүргэгчийн дагуу **доош** шидэгдсэн
энгийн бие шиг хөдөлнө.

<!-- solution -->
**Хаана салах вэ.** Босоо шулуунаас хэмжсэн өнцгийг $\theta$ гэе. Энерги хадгалагдах хуулиар

$$
v^2 = 2gR(1-\cos\theta).
$$

Радиусын дагуу $mg\cos\theta - N = mv^2/R$. $N = 0$ үед бие гадаргуугаас сална:

$$
g\cos\theta = 2g(1-\cos\theta) \quad\Rightarrow\quad \cos\theta = \tfrac23, \qquad \theta \approx 48.2° .
$$

Энэ өнцөг $R$-ээс ч, $g$-ээс ч хамаарахгүй. Тэнд хурд нь $v = \sqrt{2gR/3} = 3.61\ \text{м/с}$.

**Нислэг.** Бие $R\sin\theta = 1.491\ \text{м}$ хэвтээ зайнаас, $R\cos\theta = 1.333\ \text{м}$ өндрөөс
нислэгээ эхэлнэ. Хурд нь бөмбөгөрт шүргэгчийн дагуу чиглэнэ:

$$
v_x = v\cos\theta = 2.41\ \text{м/с}, \qquad v_y = v\sin\theta = 2.69\ \text{м/с} \ \text{(доош)}.
$$

Унах хугацааг $R\cos\theta = v_y t + \tfrac12 g t^2$-ээс олно:

$$
t = \frac{-v_y + \sqrt{v_y^2 + 2gR\cos\theta}}{g} = 0.315\ \text{с}.
$$

$$
x = R\sin\theta + v_x t = 1.491 + 0.759 \approx 2.25\ \text{м}.
$$

Хоёр зүйлийг шалгая. Хариу $R$-ээс их тул бие бөмбөгөрийг дахин шүргэхгүй. Мөн $x$ нь $R$-д
пропорционал ($x = 1.125R$) бөгөөд $g$ агуулахгүй: өгөгдлөөс өөр урт гаргах боломжгүй.
