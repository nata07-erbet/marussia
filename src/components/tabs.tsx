import styled from 'styled-components';
import React, { PropsWithChildren, useState } from 'react';

const IconWrapper = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  background-color: transparent;
  border: none;

  &[data-active ='active']: border-bottom: 1.50px solid #dc5dfc;

`;

const Icon = styled.span`
`;

const Label = styled.span`
  font-weight: 400;
  font-size: 24px;
  line-height: 133%;
`;

const WrapperTabs = styled.div`
  display: flex;
  gap: 64px;
`;

type TabProps<TabId extends string> = PropsWithChildren<{
  id: TabId;
  active: boolean;
  icon: React.ReactNode;
  onClick?: () => void;
}>;

function Tab<TabId extends string>({
  active,
  icon,
  onClick,
  children
}: TabProps<TabId>) {
  return (
    <IconWrapper
      data-active={active}
      onClick={onClick}
    >
      <Icon>{icon}</Icon>
      <Label>{children}</Label>
    </IconWrapper>
  );
}

type TabsProps<TabId extends string> = {
  tabs: Omit<TabProps<TabId>, 'active'>[];
  onTabChange: (id: TabId) => void;
  defaultTabId: TabId;
};

function Tabs<TabId extends string>({
  tabs,
  onTabChange,
  defaultTabId
}: TabsProps<TabId>) {
  const [activeId, setActiveId] = useState<string>(defaultTabId);

  const handleClickTab = (id: TabId) => {
    onTabChange?.(id);
    setActiveId(id);
  };

  return (
    <WrapperTabs>
      {tabs.map((tab, index) => (
        <Tab
          key={index}
          active={tab.id === activeId}
          icon={tab.icon}
          onClick={() => {
            handleClickTab(tab.id);
            tab.onClick?.();
          }}
          id={tab.id}
        >
          {tab.children}
        </Tab>
      ))}
    </WrapperTabs>
  );
}

export { Tab, Tabs };
