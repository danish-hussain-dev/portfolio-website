import styles from "./SkillsStyles.module.css";
import checkMarkIconDark from "../../assets/checkmark-dark.svg";
import checkMarkIconLight from "../../assets/checkmark-light.svg";
import SkillList from "../../common/SkillList";
import { useTheme } from "../../common/ThemeContext.jsx";

const Skills = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <section id="skills" className={styles.container}>
      <h1 className="sectionTitle">Skills</h1>
      <div className={styles.skillList}>
        <SkillList
          src={theme === "light" ? checkMarkIconLight : checkMarkIconDark}
          skill="HTML"
        />
        <SkillList
          src={theme === "light" ? checkMarkIconLight : checkMarkIconDark}
          skill="CSS"
        />
        <SkillList
          src={theme === "light" ? checkMarkIconLight : checkMarkIconDark}
          skill="Javascript"
        />
      </div>
      <hr />
      <div className={styles.skillList}>
        <SkillList
          src={theme === "light" ? checkMarkIconLight : checkMarkIconDark}
          skill="React"
        />
        <SkillList
          src={theme === "light" ? checkMarkIconLight : checkMarkIconDark}
          skill="Tailwind"
        />
        <SkillList
          src={theme === "light" ? checkMarkIconLight : checkMarkIconDark}
          skill="Git"
        />
      </div>
      <hr />
    </section>
  );
};

export default Skills;
