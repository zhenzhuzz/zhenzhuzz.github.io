---
permalink: /
title: "About Me"
title_zh: "关于我"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<div class="profile-intro">
  <p><span data-locale="en" lang="en">I’m Zhen Zhu, an AI product manager at <strong>OBSBOT</strong>. I design sports cameras for youth teams and families. My work covers gimbal mechanics and the algorithms that guide each shot.</span><span data-locale="zh" lang="zh-CN">我是朱镇，在 <strong>OBSBOT 寻影</strong> 担任 AI 产品经理，负责三款面向青少年比赛与训练的体育相机。从云台的运动范围，到比赛中镜头该跟谁、何时切换，我都参与设计与验证。</span></p>
  <p><span data-locale="en" lang="en">My background is in mechanical engineering. At <a href="https://www.tsinghua.edu.cn/en/">Tsinghua University</a>, I built a robotic milling system and studied how vibrations shape a machined surface. I now use simulation and match footage to test camera behavior on the field.</span><span data-locale="zh" lang="zh-CN">我在<a href="https://www.tsinghua.edu.cn/">清华大学</a>读机械工程硕士时，搭建了机器人铣削系统，研究振动如何改变工件表面。现在，我用三维仿真与比赛实拍检验相机在场边的表现。</span></p>
</div>

<div class="home-work">
  <h2><a href="/projects/"><span data-locale="en" lang="en">Selected projects</span><span data-locale="zh" lang="zh-CN">代表项目</span> <span aria-hidden="true">↗</span></a></h2>
  <div class="home-films">
    {% for work in site.data.sports_projects %}
    <a href="/projects/#{{ work.id }}">
      <img width="480" height="264" src="/images/projects/{{ work.id }}.jpg" alt="">
      <span class="home-caption"><span data-locale="en" lang="en">{{ work.home_en }}</span><span data-locale="zh" lang="zh-CN">{{ work.home_zh }}</span><small>{{ work.watch }}</small></span>
    </a>
    {% endfor %}
  </div>
</div>

<div class="profile-news">
  <h2><span data-locale="en" lang="en">Recent News</span><span data-locale="zh" lang="zh-CN">近况</span></h2>
  <ul class="news-list">
    <li><time datetime="2026-12">2026.12</time><div><span data-locale="en" lang="en">Received an Excellence Award in the Ascend AI Operator Challenge and third prize in the Kunpeng High Performance Computing Global Challenge.</span><span data-locale="zh" lang="zh-CN">获昇腾 AI 创新大赛算子挑战赛优秀奖、鲲鹏创新大赛高性能计算全球挑战赛三等奖。</span></div></li>
    <li><time datetime="2026-08">2026.08</time><div><span data-locale="en" lang="en">Joined <strong>OBSBOT</strong> to work on AI sports cameras.</span><span data-locale="zh" lang="zh-CN">加入 <strong>OBSBOT 寻影</strong>，负责 AI 体育相机。</span></div></li>
    <li><time datetime="2025-11">2025.11</time><div><span data-locale="en" lang="en">My first-author <a href="https://doi.org/10.1016/j.jmapro.2025.10.007">paper on chatter, forced vibration and milled surfaces</a> appeared in the <em>Journal of Manufacturing Processes</em>.</span><span data-locale="zh" lang="zh-CN">以第一作者在 <em>Journal of Manufacturing Processes</em> 发表<a href="https://doi.org/10.1016/j.jmapro.2025.10.007">颤振与强迫振动解耦及铣削表面形貌预测研究</a>。</span></div></li>
    <li><time datetime="2025-06">2025.06</time><div><span data-locale="en" lang="en">Completed my master’s in mechanical engineering at Tsinghua University.</span><span data-locale="zh" lang="zh-CN">获清华大学机械工程硕士学位。</span></div></li>
  </ul>
  <details>
    <summary><span data-locale="en" lang="en">Earlier news · 2020–2024</span><span data-locale="zh" lang="zh-CN">往期动态 · 2020–2024</span></summary>
    <ul class="news-list">
    <li><time datetime="2024-10">2024.10</time><div><span data-locale="en" lang="en"><strong>Functionalization and prediction of end milling surface topography based on a quantitative indicator of chatter and forced vibration</strong> under review by <strong>International Journal of Machine Tools and Manufacture</strong> (IF=14, JCR-Q1).</span><span data-locale="zh" lang="zh-CN">将铣削振动与表面形貌预测的研究提交期刊评审。</span></div></li>
    <li><time datetime="2024-10">2024.10</time><div><span data-locale="en" lang="en">Awarded <strong>Second-class Scholarship for Comprehensive Performance</strong> by Tsinghua.</span><span data-locale="zh" lang="zh-CN">获清华大学二等综合优秀奖学金。</span></div></li>
    <li><time datetime="2024-08">2024.08</time><div><span data-locale="en" lang="en">Visiting <a href="https://www.ipk.fraunhofer.de/en/about-us/director.html">Prof. Eckart Uhlmann</a> @ Fraunhofer IPK & IWF, TU Berlin.</span><span data-locale="zh" lang="zh-CN">赴柏林工业大学 IWF 和弗劳恩霍夫 IPK 研究所访学。</span></div></li>
    <li><time datetime="2024-07">2024.07</time><div><span data-locale="en" lang="en"><a href="https://doi.org/10.3390/fractalfract8080455">A Rapid Method to Quantify High-Frequency-Dominant Signals Based on Fixed-Interval Fractal Dimension</a> accepted by <strong>Fractal and Fractional</strong> (IF=3.6, JCR-Q1).</span><span data-locale="zh" lang="zh-CN">关于固定间隔分形维数的论文获 <a href="https://doi.org/10.3390/fractalfract8080455">Fractal and Fractional</a> 录用。</span></div></li>
    <li><time datetime="2024-04">2024.04</time><div><span data-locale="en" lang="en">Attending <a href="https://www.yenchingglobalsymposium.com/">Yenching Global Symposium (YGS) 2024</a> as delegate, held by Peking University in Beijing.</span><span data-locale="zh" lang="zh-CN">作为代表参加北京大学<a href="https://www.yenchingglobalsymposium.com/">燕京全球青年学者论坛</a>。</span></div></li>
    <li><time datetime="2024-04">2024.04</time><div><span data-locale="en" lang="en">Completed the setup of lab's <strong>1st Robotic Machining System (ABB IRB6700)</strong> for milling and drilling, achieving 0.3 mm average absolute error. Developed ABB's PC SDK application with motion command delay under 7 ms.</span><span data-locale="zh" lang="zh-CN">搭建实验室第一套 ABB IRB 6700 机器人铣削与钻削系统，平均绝对误差为 0.3 mm，运动指令延迟低于 7 ms。</span></div></li>
    <li><time datetime="2023-12">2023.12</time><div><span data-locale="en" lang="en">Visiting <a href="https://unfccc.int/cop28/">COP28 UN Climate Change Conference</a> in Dubai, UAE.</span><span data-locale="zh" lang="zh-CN">在迪拜参加<a href="https://unfccc.int/cop28/">联合国气候变化大会 COP28</a>。</span></div></li>
    <li><time datetime="2023-10">2023.10</time><div><span data-locale="en" lang="en">Awarded <strong>Second-class Scholarship for Comprehensive Performance</strong> by Tsinghua.</span><span data-locale="zh" lang="zh-CN">获清华大学二等综合优秀奖学金。</span></div></li>
    <li><time datetime="2023-08">2023.08</time><div><span data-locale="en" lang="en">Organizing <a href="https://goglobal.tsinghua.edu.cn/tgyd/">1st Tsinghua Global Youth Dialogue (TGYD)</a> across Shenzhen, Chengdu, and Beijing, as one of three core organizers and co-founder.</span><span data-locale="zh" lang="zh-CN">作为联合发起人和三名核心组织者之一，在深圳、成都和北京举办<a href="https://goglobal.tsinghua.edu.cn/tgyd/">首届清华全球青年对话</a>。</span></div></li>
    <li><time datetime="2023-07">2023.07</time><div><span data-locale="en" lang="en">Attending <a href="https://ec.hkust.edu.hk/entrepreneurship-bootcamp">1st Entrepreneurship Bootcamp</a> held by Hong Kong University of Science and Technology (HKUST) Entrepreneurship Center.</span><span data-locale="zh" lang="zh-CN">参加香港科技大学创业中心<a href="https://ec.hkust.edu.hk/entrepreneurship-bootcamp">首届创业训练营</a>。</span></div></li>
    <li><time datetime="2022-07">2022.07</time><div><span data-locale="en" lang="en">Graduated from Tianjin University with honor: awarded <strong>Outstanding Graduate</strong> by Tianjin Ministry of Education, by Tianjin University.</span><span data-locale="zh" lang="zh-CN">获天津市与天津大学优秀毕业生荣誉。</span></div></li>
    <li><time datetime="2021-10">2021.10</time><div><span data-locale="en" lang="en">Awarded <strong>National Scholarship</strong> by Ministry of Education, top scholarship in China, 0.2% domestically.</span><span data-locale="zh" lang="zh-CN">获国家奖学金。</span></div></li>
    <li><time datetime="2020-10">2020.10</time><div><span data-locale="en" lang="en">Awarded <strong>CASC Scholarship</strong> by Tianjin University, top scholarship for TJU sophomores, 1 student per major.</span><span data-locale="zh" lang="zh-CN">获航天科技集团 CASC 奖学金。</span></div></li>
    </ul>
  </details>
</div>

<div class="profile-academic">
  <h2><span data-locale="en" lang="en">Academic background</span><span data-locale="zh" lang="zh-CN">学术经历</span></h2>
  <p><span data-locale="en" lang="en">I studied robotic machining with <a href="https://www.sigs.tsinghua.edu.cn/ff_en/">Dr. Feng Feng</a> and <a href="https://me.tsinghua.edu.cn/en/info/1271/1991.htm">Prof. Pingfa Feng</a> at Tsinghua. The Sino-German Mobility Programme took me to <a href="https://www.ipk.fraunhofer.de/en.html">Fraunhofer IPK</a> and <a href="https://www.tu.berlin/en/iwf">TU Berlin’s IWF</a>, where I worked with <a href="https://www.ipk.fraunhofer.de/en/about-us/director.html">Prof. Eckart Uhlmann</a>.</span><span data-locale="zh" lang="zh-CN">在清华大学，我跟随 <a href="https://www.sigs.tsinghua.edu.cn/ff_en/">Feng Feng 博士</a>和<a href="https://me.tsinghua.edu.cn/en/info/1271/1991.htm">冯平法教授</a>研究机器人加工。通过中德人员交流项目，我前往<a href="https://www.ipk.fraunhofer.de/en.html">弗劳恩霍夫 IPK 研究所</a>和<a href="https://www.tu.berlin/en/iwf">柏林工业大学 IWF</a>，与 <a href="https://www.ipk.fraunhofer.de/en/about-us/director.html">Eckart Uhlmann 教授</a>合作。</span></p>
  <p><span data-locale="en" lang="en">I earned my bachelor’s in mechanical engineering from <a href="https://www.tju.edu.cn/english/">Tianjin University</a> in 2022. My undergraduate research was supported by <a href="https://me.tju.edu.cn/faculty_teachers.action?cla=5&amp;teacherid=1460">Prof. Shuxin Wang</a>, <a href="https://me.tju.edu.cn/faculty_teachers.action?cla=5&amp;teacherid=1768">Prof. Yanhui Wang</a> and <a href="https://me.tju.edu.cn/faculty_teachers.action?cla=5&amp;teacherid=1778">Prof. Fujun Wang</a>.</span><span data-locale="zh" lang="zh-CN">2022 年，我毕业于<a href="https://www.tju.edu.cn/english/">天津大学</a>机械工程专业。本科期间，<a href="https://me.tju.edu.cn/faculty_teachers.action?cla=5&amp;teacherid=1460">Shuxin Wang</a>、<a href="https://me.tju.edu.cn/faculty_teachers.action?cla=5&amp;teacherid=1768">Yanhui Wang</a> 和 <a href="https://me.tju.edu.cn/faculty_teachers.action?cla=5&amp;teacherid=1778">Fujun Wang</a> 三位教授指导了我的科研工作。</span></p>
  <p><a href="/publications/"><span data-locale="en" lang="en">Publications</span><span data-locale="zh" lang="zh-CN">论文</span></a> · <a href="/projects/#academic-projects"><span data-locale="en" lang="en">Academic projects</span><span data-locale="zh" lang="zh-CN">学术项目</span></a></p>
</div>
