import { Row, IconButton, Text, Line } from "@once-ui-system/core";
import { person, social } from "@/resources";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Row as="footer" fillWidth horizontal="center" paddingTop="40">
      
      <Row  fillWidth direction="column" gap="24">

        {/* Divider */}
        <Line />

        {/* Content */}
        <Row
          paddingY="16"
          paddingX="24"
          horizontal="between"
          vertical="center"
          s={{
            direction: "column",
            horizontal: "center",
            align: "center",
            gap: "16",
          }}
        >
          {/* Left Text */}
          <Text variant="body-default-s" onBackground="neutral-weak">
            © {currentYear} {person.name}. All rights reserved.
          </Text>

          {/* Social Icons */}
          <Row gap="12">
            {social.map(
              (item) =>
                item.link && (
                  <IconButton
                    key={item.name}
                    href={item.link}
                    icon={item.icon}
                    tooltip={item.name}
                    size="s"
                    variant="ghost"
                  />
                )
            )}
          </Row>
        </Row>

      </Row>
    </Row>
  );
};