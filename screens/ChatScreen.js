// screens/ChatScreen.js
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView
} from 'react-native';
import { COLORS } from '../constants/Colors';
import Icon from 'react-native-vector-icons/Feather';

export default function ChatScreen({ route, navigation }) {
  const { userId } = route.params;
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const flatListRef = useRef(null);

  useEffect(() => {
    // Load chat messages
    loadMessages();
    
    // Set up Socket.io connection for real-time messaging
    // setupSocketConnection();
    
    return () => {
      // Cleanup socket connection
      // cleanupSocketConnection();
    };
  }, []);

  const loadMessages = () => {
    // Mock messages - Replace with real chat data
    const mockMessages = [
      {
        id: '1',
        text: 'Hi! I saw your profile and would love to connect.',
        senderId: userId,
        timestamp: new Date(Date.now() - 3600000),
        isOwn: false
      },
      {
        id: '2',
        text: 'Hello! Nice to meet a fellow Malayali in Melbourne!',
        senderId: 'currentUser',
        timestamp: new Date(Date.now() - 3000000),
        isOwn: true
      },
      {
        id: '3',
        text: 'Which part of Kerala are you from?',
        senderId: userId,
        timestamp: new Date(Date.now() - 2400000),
        isOwn: false
      },
      {
        id: '4',
        text: 'I\'m from Ernakulam. How about you?',
        senderId: 'currentUser',
        timestamp: new Date(Date.now() - 1800000),
        isOwn: true
      }
    ];
    setMessages(mockMessages);
  };

  const sendMessage = () => {
    if (newMessage.trim() === '') return;

    const message = {
      id: Date.now().toString(),
      text: newMessage,
      senderId: 'currentUser',
      timestamp: new Date(),
      isOwn: true
    };

    setMessages(prevMessages => [...prevMessages, message]);
    setNewMessage('');
    
    // Scroll to bottom
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);

    // Send message via Socket.io
    // socket.emit('sendMessage', message);
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString('en-AU', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const renderMessage = ({ item }) => (
    <View style={[
      chatStyles.messageContainer,
      item.isOwn ? chatStyles.ownMessage : chatStyles.otherMessage
    ]}>
      <Text style={[
        chatStyles.messageText,
        item.isOwn ? chatStyles.ownMessageText : chatStyles.otherMessageText
      ]}>
        {item.text}
      </Text>
      <Text style={[
        chatStyles.timestamp,
        item.isOwn ? chatStyles.ownTimestamp : chatStyles.otherTimestamp
      ]}>
        {formatTime(item.timestamp)}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={chatStyles.container}>
      <KeyboardAvoidingView 
        style={chatStyles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Chat Header */}
        <View style={chatStyles.header}>
          <TouchableOpacity 
            style={chatStyles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <Text style={chatStyles.headerTitle}>Arjun Krishna</Text>
          <TouchableOpacity style={chatStyles.moreButton}>
            <Icon name="more-vertical" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* Messages List */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={chatStyles.messagesList}
          showsVerticalScrollIndicator={false}
        />

        {/* Message Input */}
        <View style={chatStyles.inputContainer}>
          <TextInput
            style={chatStyles.textInput}
            placeholder="Type a message..."
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
            placeholderTextColor={COLORS.gray}
          />
          <TouchableOpacity 
            style={chatStyles.sendButton}
            onPress={sendMessage}
          >
            <Icon name="send" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const chatStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  moreButton: {
    padding: 5,
  },
  messagesList: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  messageContainer: {
    maxWidth: '80%',
    marginVertical: 5,
    padding: 12,
    borderRadius: 15,
  },
  ownMessage: {
    backgroundColor: COLORS.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 5,
  },
  otherMessage: {
    backgroundColor: COLORS.white,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 5,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  ownMessageText: {
    color: COLORS.white,
  },
  otherMessageText: {
    color: COLORS.dark,
  },
  timestamp: {
    fontSize: 11,
    marginTop: 5,
  },
  ownTimestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'right',
  },
  otherTimestamp: {
    color: COLORS.gray,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.light,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.light,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    maxHeight: 100,
    fontSize: 16,
    color: COLORS.dark,
  },
  sendButton: {
    backgroundColor: COLORS.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});