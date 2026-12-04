import LoginForm from "../../components/LoginForm.js";
import GateBackdrop from "../../components/GateBackdrop.js";
import PageHeading from "../../components/PageHeading.js";
import { getLang } from "../../utils/lang.js";
import { getLux } from "../../utils/lux.js";
import { sentenceCase, t } from "../../utils/strings.js";

const styles = {
  wrap: {
    maxWidth: 720,
    margin: "0 auto",
    padding: "48px 24px 80px",
  },
};

export default async function LoginPage() {
  const lang = await getLang();
  const lux = await getLux(); // LUXURY mode: the night gate behind the form
  return (
    <main style={styles.wrap}>
      {lux && <GateBackdrop />}
      <PageHeading
        back={{ href: "/", label: t(lang, "P1") }}
        kicker={t(lang, "A1")}
        title={sentenceCase(lang, "H6")}
      >
        {t(lang, "A2")}
      </PageHeading>
      <LoginForm lang={lang} />
    </main>
  );
}
