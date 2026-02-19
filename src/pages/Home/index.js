import React, { useEffect, useState } from "react";
import { TouchableOpacity, Modal } from "react-native";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { Background, ListBalance, Area, Title, List } from "./styles";
import api from "../../services/api";
import Header from "../../components/Header";
import { format } from 'date-fns';
import { useIsFocused } from "@react-navigation/native";
import BalanceItem from "../../components/BalanceItem";
import HistoricoList from "../../components/HistoricoList";
import CalendarModal from "../../components/CalendarModal";

export default function Home() {
    const [listBalance, setListBalance] = useState([]);
    const isFocused = useIsFocused();
    const [dateMovements, setDateMovements] = useState(new Date());
    const [movements, setMovements] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    useEffect(() => {
        let isActive = true;

        async function loadMovements() {
            let date = new Date(dateMovements);
            let onlyDate = date.valueOf() + date.getTimezoneOffset() * 60 * 1000;
            let dateFormatted = format(onlyDate, 'dd/MM/yyyy');
            const receives = await api.get('/receives', {
                params: {
                    date: dateFormatted
                }
            });
            const balance = await api.get('/balance', {
                params: {
                    date: dateFormatted
                }
            });
            if (isActive) {
                setMovements(receives.data);
                setListBalance(balance.data);
            }

        }

        loadMovements();
        return () => { isActive = false; }
    }, [isFocused, dateMovements]);

    async function handleDelete(id) {
        try {
            await api.delete(`/receives/delete`, {
                params: {
                    item_id: id
                }
            });
            setDateMovements(new Date());
        } catch (error) {
            console.log(error)
        }
    }
    function filterDateMovements(dateSeletced) {
        setDateMovements(dateSeletced);
    }
    return (
        <Background>
            <Header title="Minhas movimentações" />
            <ListBalance
                data={listBalance}

                showsVerticalScrollIndicator={false}
                horizontal={true}
                keyExtractor={(item) => item.tag}

                renderItem={({ item }) => <BalanceItem data={item} />}
            />

            <Area>
                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}
                
                onPress={() => setModalVisible(true)}
                >

                    <MaterialIcons name="event" size={24} color="#121212" />
                    <Title>Últimos registros</Title>
                </TouchableOpacity>
            </Area>

            <List
                data={movements}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <HistoricoList data={item} deleteItem={handleDelete} />}
                showsVerticalScrollIndicator={false}

                contentContainerStyle={{ paddingBottom: 20 }}

            />

            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <CalendarModal 
                setVisible={() => setModalVisible(false)} 
                handleFilter={filterDateMovements}
                />
            </Modal>
        </Background>
    )
}