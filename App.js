import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Pressable,
  StatusBar,
  StyleSheet,
} from "react-native";
const { BRAND, LEVELS } = require("./data");
const {
  MAX_LIVES,
  RECOVERY_COST,
  createInitialState,
  startGame,
  tick,
  currentQuestion,
  canRecoverLife,
  recoverLife,
  chooseAnswer,
} = require("./engine");

export default function App() {
  const [game, setGame] = useState(createInitialState);
  useEffect(() => {
    const timer = setInterval(() => setGame((prev) => tick(prev)), 1000);
    return () => clearInterval(timer);
  }, []);

  const totalQuestions = LEVELS.reduce(
    (n, level) => n + level.questions.length,
    0,
  );
  const question = currentQuestion(game, LEVELS);
  const correctCount = game.history.filter((item) => item.correct).length;
  const canRecover = canRecoverLife(game);

  function handleChoose(index) {
    setGame((prev) => chooseAnswer(prev, index, LEVELS));
  }

  function handleRecoverLife() {
    setGame((prev) => recoverLife(prev));
  }

  function handleRestart() {
    setGame(() => startGame());
  }

  const inProgress = game.phase === "playing";
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>{BRAND.tagline}</Text>
          <Text style={styles.title}>{BRAND.title}</Text>
          <Text style={styles.subtitle}>{BRAND.subtitle}</Text>
        </View>
        <View style={styles.scoreboard}>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>PUNTOS</Text>
            <Text style={styles.metricValue}>{game.score}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>VIDAS</Text>
            <Text style={styles.metricValue}>{game.lives}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>TIEMPO</Text>
            <Text style={styles.metricValue}>{game.elapsed}s</Text>
          </View>
        </View>

        {game.phase === "ready" && (
          <View style={styles.panel}>
            <Text style={styles.section}>SISTEMA EN EMERGENCIA</Text>
            <Text style={styles.body}>{BRAND.intro}</Text>
            <Text style={styles.body}>
              3 niveles · {totalQuestions} decisiones · {MAX_LIVES} vidas
              iniciales.
            </Text>
            <Pressable style={styles.primaryButton} onPress={handleRestart}>
              <Text style={styles.primaryText}>INICIAR RESCATE</Text>
            </Pressable>
          </View>
        )}

        {inProgress && question && (
          <View style={styles.panel}>
            <Text style={styles.section}>
              NIVEL {game.levelIndex + 1} · {LEVELS[game.levelIndex].name}
            </Text>
            <Text style={styles.progress}>
              Pregunta {game.questionIndex + 1} de{" "}
              {LEVELS[game.levelIndex].questions.length}
            </Text>
            <Text style={styles.question}>{question.text}</Text>
            <View style={styles.options}>
              {question.options.map((option, index) => (
                <Pressable
                  key={`${question.id}-${index}`}
                  style={styles.optionButton}
                  onPress={() => handleChoose(index)}
                >
                  <Text style={styles.optionIndex}>
                    {String.fromCharCode(65 + index)}
                  </Text>
                  <Text style={styles.optionText}>{option}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={styles.hint}>
              Racha de aciertos: {game.streak} (+5 pts cada 3 seguidos)
            </Text>
            <Text style={styles.hint}>
              Respuestas registradas: {game.history.length}/{totalQuestions}
            </Text>

            <Pressable
              disabled={!canRecover}
              style={[styles.secondaryButton, !canRecover && styles.disabled]}
              onPress={handleRecoverLife}
            >
              <Text style={styles.secondaryText}>
                {game.recoveryUsed
                  ? "Recuperar 1 vida (Ya usada en esta partida)"
                  : `Recuperar 1 vida (-${RECOVERY_COST} pts)`}
              </Text>
            </Pressable>

            <Pressable style={styles.minorButton} onPress={handleRestart}>
              <Text style={styles.minorText}>Reiniciar partida</Text>
            </Pressable>
          </View>
        )}

       {(game.phase === "won" || game.phase === "lost") && (
          <View style={styles.panel}>
            <Text style={styles.section}>
              {game.phase === "won"
                ? "MISIÓN COMPLETADA"
                : "MISIÓN INTERRUMPIDA"}
            </Text>
            <Text style={styles.question}>
              {game.phase === "won"
                ? "Recuperaste el sistema."
                : "Se agotaron tus vidas."}
            </Text>
            <Text style={styles.body}>
              Respuestas: {game.history.length}/{totalQuestions}
            </Text>
            <Text style={styles.body}>Aciertos: {correctCount}</Text>
            <Text style={styles.body}>Puntos finales: {game.score}</Text>
            <Text style={styles.body}>
              Tiempo total: {game.elapsed} segundos
            </Text>

            <View style={styles.historyBox}>
              <Text style={styles.section}>HISTORIAL DE RESPUESTAS</Text>
              {game.history.map((item, idx) => (
                <View
                  key={`${item.questionId}-${idx}`}
                  style={styles.historyItem}
                >
                  <Text style={styles.historyMeta}>
                    #{idx + 1} · Nivel {item.level} ({item.levelName}) ·{" "}
                    {item.resultLabel}
                  </Text>
                  <Text style={styles.historyQuestion}>{item.questionText}</Text>
                  <Text style={styles.historyChoice}>
                    Opción: {String.fromCharCode(65 + item.optionIndex)} -{" "}
                    {item.optionLabel}
                  </Text>
                </View>
              ))}
            </View>

            <Pressable style={styles.primaryButton} onPress={handleRestart}>
              <Text style={styles.primaryText}>VOLVER A JUGAR</Text>
            </Pressable>
          </View>
        )}
        <Text style={styles.footer}>CÓDIGO EN CRISIS · DESAFÍO INDIVIDUAL</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BRAND.dark },
  page: { padding: 18, paddingBottom: 36 },
  header: { marginTop: 12, marginBottom: 20 },
  eyebrow: {
    color: BRAND.accent,
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: "800",
    marginBottom: 8,
  },
  title: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 1,
  },
  subtitle: { color: "#cad4df", fontSize: 15, marginTop: 5 },
  scoreboard: { flexDirection: "row", gap: 9, marginBottom: 18 },
  metric: {
    backgroundColor: "#ffffff12",
    borderRadius: 12,
    padding: 13,
    flex: 1,
  },
  metricLabel: {
    color: "#a3b1c2",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  metricValue: {
    color: "#ffffff",
    fontWeight: "900",
    fontSize: 23,
    marginTop: 5,
  },
  panel: { backgroundColor: "#ffffff", borderRadius: 18, padding: 20, gap: 10 },
  section: {
    color: BRAND.accent,
    letterSpacing: 1,
    fontWeight: "900",
    fontSize: 12,
  },
  body: { color: "#344356", fontSize: 15, lineHeight: 22 },
  progress: { color: "#627387", fontSize: 13 },
  question: {
    color: "#1f2b39",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 6,
    marginBottom: 6,
    lineHeight: 30,
  },
  options: { gap: 10 },
  optionButton: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f4f7fa",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#e4eaf0",
  },
  optionIndex: {
    width: 33,
    color: BRAND.accent,
    fontWeight: "900",
    fontSize: 16,
  },
  optionText: { color: "#243346", fontSize: 14, flex: 1, lineHeight: 20 },
  hint: { color: "#6a7b8c", fontSize: 12 },
  primaryButton: {
    backgroundColor: BRAND.accent,
    minHeight: 50,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
    padding: 9,
  },
  primaryText: { color: "#ffffff", fontWeight: "900", fontSize: 14 },
  secondaryButton: {
    borderColor: BRAND.accent,
    borderWidth: 1,
    padding: 13,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 8,
  },
  secondaryText: {
    color: BRAND.dark,
    fontSize: 12,
    fontWeight: "800",
    textAlign: "center",
  },
  disabled: { opacity: 0.4 },
  minorButton: { marginTop: 2, alignSelf: "center", paddingVertical: 8 },
  minorText: {
    color: "#6c7d8e",
    fontSize: 12,
    textDecorationLine: "underline",
  },
  footer: {
    color: "#8495a8",
    fontSize: 10,
    marginTop: 20,
    textAlign: "center",
    letterSpacing: 1,
  },
  historyBox: {
    marginTop: 10,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#e4eaf0",
    gap: 8,
  },
  historyItem: {
    backgroundColor: "#f4f7fa",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#e4eaf0",
    gap: 3,
  },
  historyMeta: {
    color: BRAND.accent,
    fontSize: 11,
    fontWeight: "800",
  },
  historyQuestion: {
    color: "#1f2b39",
    fontSize: 13,
    fontWeight: "700",
  },
  historyChoice: {
    color: "#344356",
    fontSize: 12,
  },
});
