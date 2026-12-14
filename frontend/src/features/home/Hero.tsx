import { Button, Group, Text, Title } from "@mantine/core";
import { AppLink } from "@/components/ui/AppLink";
import classes from "./Hero.module.css";

// The top section of the home page.
export function Hero() {
  return (
    <section className={classes.hero}>
      <Title order={1}>שלום</Title>
      <Text c="dimmed" mt="sm">
        סטודיו לעיצוב פנים. האתר בבנייה.
      </Text>
      <Group mt="lg">
        <Button>לפרויקטים</Button>
        <Button variant="default">צור קשר</Button>
      </Group>
      <Text size="sm" mt="md">
        <AppLink to="/">חזרה לדף הבית</AppLink>
      </Text>
    </section>
  );
}
